import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { Venta } from './entidades/venta.entity';
import { DetalleVenta } from './entidades/detalle-venta.entity';
import { Cliente } from '../clientes/entidades/cliente.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { MetodoPago } from '../metodos-pago/entidades/metodo-pago.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { MovimientoInventario } from '../movimientos-inventario/entidades/movimiento-inventario.entity';
import { CuentaCobrar } from '../cuentas-cobrar/entidades/cuenta-cobrar.entity';
import { CrearVentaDto } from './dto/crear-venta.dto';
import { ActualizarVentaDto } from './dto/actualizar-venta.dto';

@Injectable()
export class VentasService {
  constructor(
    @InjectRepository(Venta)
    private readonly ventasRepositorio: Repository<Venta>,

    @InjectRepository(DetalleVenta)
    private readonly detallesRepositorio: Repository<DetalleVenta>,

    @InjectRepository(Cliente)
    private readonly clientesRepositorio: Repository<Cliente>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,

    @InjectRepository(Producto)
    private readonly productosRepositorio: Repository<Producto>,

    @InjectRepository(MetodoPago)
    private readonly metodosPagoRepositorio: Repository<MetodoPago>,

    @InjectRepository(StockSucursal)
    private readonly stockSucursalesRepositorio: Repository<StockSucursal>,

    @InjectRepository(MovimientoInventario)
    private readonly movimientosInventarioRepositorio: Repository<MovimientoInventario>,

    @InjectRepository(CuentaCobrar)
    private readonly cuentasCobrarRepositorio: Repository<CuentaCobrar>,

    private readonly dataSource: DataSource,
  ) {}

  async listar(): Promise<Venta[]> {
    return this.ventasRepositorio.find({
      relations: {
        cliente: true,
        usuario: true,
        metodo_pago: true,
        detalles: {
          producto: true,
          stock_sucursal: true,
        },
      },
      order: {
        id_venta: 'DESC',
      },
    });
  }

  async listarActivas(): Promise<Venta[]> {
    return this.ventasRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        cliente: true,
        usuario: true,
        metodo_pago: true,
        detalles: {
          producto: true,
          stock_sucursal: true,
        },
      },
      order: {
        id_venta: 'DESC',
      },
    });
  }

  async buscarPorId(id_venta: number): Promise<Venta> {
    const venta = await this.ventasRepositorio.findOne({
      where: {
        id_venta,
      },
      relations: {
        cliente: true,
        usuario: true,
        metodo_pago: true,
        detalles: {
          producto: true,
          stock_sucursal: true,
        },
      },
    });

    if (!venta) {
      throw new NotFoundException(`Venta con ID ${id_venta} no encontrada.`);
    }

    return venta;
  }

  async crear(datos: CrearVentaDto): Promise<Venta> {
    if (!datos.detalles || datos.detalles.length === 0) {
      throw new BadRequestException(
        'Debe enviar al menos un producto en la venta.',
      );
    }

    const clientePorPagar = datos.cliente_por_pagar ?? 0;

    if (clientePorPagar === 1 && datos.id_cliente === undefined) {
      throw new BadRequestException(
        'Para una venta al crédito debe seleccionar un cliente.',
      );
    }

    if (datos.id_cliente !== undefined) {
      const cliente = await this.clientesRepositorio.findOne({
        where: {
          id_cliente: datos.id_cliente,
          activo: 1,
        },
      });

      if (!cliente) {
        throw new NotFoundException(
          `Cliente activo con ID ${datos.id_cliente} no encontrado.`,
        );
      }
    }

    const usuario = await this.usuariosRepositorio.findOne({
      where: {
        id_usuario: datos.id_usuario,
        activo: 1,
      },
    });

    if (!usuario) {
      throw new NotFoundException(
        `Usuario activo con ID ${datos.id_usuario} no encontrado.`,
      );
    }

    if (datos.id_metodo_pago !== undefined) {
      const metodoPago = await this.metodosPagoRepositorio.findOne({
        where: {
          id_metodo_pago: datos.id_metodo_pago,
          activo: 1,
        },
      });

      if (!metodoPago) {
        throw new NotFoundException(
          `Método de pago activo con ID ${datos.id_metodo_pago} no encontrado.`,
        );
      }
    }

    return this.dataSource.transaction(async (manager) => {
      let subtotalVenta = 0;
      let descuentoItems = 0;
      let ivaTotal = 0;

      const descuentoGeneral = Number(
        datos.descuento_total ?? datos.descuento ?? 0,
      );

      const nuevaVenta = manager.create(Venta, {
        id_cliente: datos.id_cliente ?? null,
        id_usuario: datos.id_usuario,
        id_metodo_pago: datos.id_metodo_pago ?? null,
        subtotal: 0,
        descuento_total: 0,
        iva_total: 0,
        total: 0,
        observacion: datos.observacion ?? null,
        cliente_por_pagar: clientePorPagar,
        fecha_entrega: new Date(),
        fecha_pago: clientePorPagar === 1 ? null : new Date(),
        activo: 1,
      });

      const ventaGuardada = await manager.save(Venta, nuevaVenta);

      for (const detalle of datos.detalles) {
        const producto = await manager.findOne(Producto, {
          where: {
            id_producto: detalle.id_producto,
            activo: 1,
          },
        });

        if (!producto) {
          throw new NotFoundException(
            `Producto activo con ID ${detalle.id_producto} no encontrado.`,
          );
        }

        const cantidad = Number(detalle.cantidad);

        let stockSucursal: StockSucursal | null = null;

        if (detalle.id_stock !== undefined) {
          stockSucursal = await manager.findOne(StockSucursal, {
            where: {
              id_stock: detalle.id_stock,
              id_producto: detalle.id_producto,
              activo: 1,
            },
          });

          if (!stockSucursal) {
            throw new NotFoundException(
              `Stock activo con ID ${detalle.id_stock} para el producto ${detalle.id_producto} no encontrado.`,
            );
          }
        } else {
          const stocksProducto = await manager.find(StockSucursal, {
            where: {
              id_producto: detalle.id_producto,
              activo: 1,
            },
            order: {
              id_stock: 'ASC',
            },
          });

          stockSucursal =
            stocksProducto.find((stock) => Number(stock.stock) >= cantidad) ??
            stocksProducto[0] ??
            null;

          if (!stockSucursal) {
            throw new NotFoundException(
              `No existe stock activo para el producto ${producto.nombre}.`,
            );
          }
        }

        if (Number(stockSucursal.stock) < cantidad) {
          throw new BadRequestException(
            `Stock insuficiente para ${producto.nombre}. Stock actual en ${stockSucursal.nombre_sucursal} - ${stockSucursal.area ?? '-'}: ${stockSucursal.stock}`,
          );
        }

        const precioUnitario =
          detalle.precio_unitario !== undefined
            ? Number(detalle.precio_unitario)
            : Number(producto.precio_venta ?? producto.precio_compra);

        const costoUnitario =
          detalle.costo_unitario !== undefined
            ? Number(detalle.costo_unitario)
            : Number(producto.precio_compra);

        const descuento = Number(detalle.descuento ?? 0);
        const iva = Number(detalle.iva ?? 0);

        const subtotalSinDescuento = precioUnitario * cantidad;
        const subtotalDetalle = subtotalSinDescuento - descuento + iva;

        subtotalVenta += subtotalSinDescuento;
        descuentoItems += descuento;
        ivaTotal += iva;

        const nuevoDetalle = manager.create(DetalleVenta, {
          id_venta: ventaGuardada.id_venta,
          id_producto: detalle.id_producto,
          id_stock: stockSucursal.id_stock,
          cantidad,
          precio_unitario: precioUnitario,
          costo_unitario: costoUnitario,
          descuento,
          iva,
          subtotal: subtotalDetalle,
        });

        await manager.save(DetalleVenta, nuevoDetalle);

        stockSucursal.stock = Number(stockSucursal.stock) - cantidad;

        await manager.save(StockSucursal, stockSucursal);

        const nuevoMovimiento = manager.create(MovimientoInventario, {
          id_producto: detalle.id_producto,
          id_stock: stockSucursal.id_stock,
          id_usuario: datos.id_usuario,
          cantidad: -cantidad,
          motivo: `Venta de mercadería - Venta #${ventaGuardada.id_venta}`,
        });

        await manager.save(MovimientoInventario, nuevoMovimiento);
      }

      const descuentoTotal = descuentoItems + descuentoGeneral;
      const totalVenta = Math.max(subtotalVenta - descuentoTotal + ivaTotal, 0);

      ventaGuardada.subtotal = subtotalVenta;
      ventaGuardada.descuento_total = descuentoTotal;
      ventaGuardada.iva_total = ivaTotal;
      ventaGuardada.total = totalVenta;

      await manager.save(Venta, ventaGuardada);

      if (clientePorPagar === 1) {
        if (ventaGuardada.id_cliente === null) {
          throw new BadRequestException(
            'No se puede crear cuenta por cobrar sin cliente.',
          );
        }

        const nuevaCuentaCobrar = manager.create(CuentaCobrar, {
          id_venta: ventaGuardada.id_venta,
          id_cliente: ventaGuardada.id_cliente,
          monto_total: totalVenta,
          activo: 1,
        });

        await manager.save(CuentaCobrar, nuevaCuentaCobrar);
      }

      const ventaCompleta = await manager.findOne(Venta, {
        where: {
          id_venta: ventaGuardada.id_venta,
        },
        relations: {
          cliente: true,
          usuario: true,
          metodo_pago: true,
          detalles: {
            producto: true,
            stock_sucursal: true,
          },
        },
      });

      if (!ventaCompleta) {
        throw new NotFoundException(
          `Venta con ID ${ventaGuardada.id_venta} no encontrada.`,
        );
      }

      return ventaCompleta;
    });
  }

  async actualizar(
    id_venta: number,
    datos: ActualizarVentaDto,
  ): Promise<Venta> {
    const venta = await this.buscarPorId(id_venta);

    if (datos.id_metodo_pago !== undefined) {
      const metodoPago = await this.metodosPagoRepositorio.findOne({
        where: {
          id_metodo_pago: datos.id_metodo_pago,
          activo: 1,
        },
      });

      if (!metodoPago) {
        throw new NotFoundException(
          `Método de pago activo con ID ${datos.id_metodo_pago} no encontrado.`,
        );
      }

      venta.id_metodo_pago = datos.id_metodo_pago;
    }

    if (datos.observacion !== undefined) {
      venta.observacion = datos.observacion;
    }

    if (datos.cliente_por_pagar !== undefined) {
      if (datos.cliente_por_pagar === 1 && venta.id_cliente === null) {
        throw new BadRequestException(
          'No se puede marcar como cliente por pagar una venta sin cliente.',
        );
      }

      venta.cliente_por_pagar = datos.cliente_por_pagar;

      if (datos.cliente_por_pagar === 0) {
        if (venta.fecha_pago === null) {
          venta.fecha_pago = new Date();
        }

        await this.dataSource.transaction(async (manager) => {
          await manager.save(Venta, venta);

          await manager.update(
            CuentaCobrar,
            {
              id_venta: venta.id_venta,
              activo: 1,
            },
            {
              activo: 0,
            },
          );
        });

        return this.buscarPorId(id_venta);
      }

      if (datos.cliente_por_pagar === 1) {
        venta.fecha_pago = null;

        await this.dataSource.transaction(async (manager) => {
          await manager.save(Venta, venta);

          const cuentaActiva = await manager.findOne(CuentaCobrar, {
            where: {
              id_venta: venta.id_venta,
              activo: 1,
            },
          });

          if (!cuentaActiva) {
            const nuevaCuentaCobrar = manager.create(CuentaCobrar, {
              id_venta: venta.id_venta,
              id_cliente: venta.id_cliente as number,
              monto_total: Number(venta.total),
              activo: 1,
            });

            await manager.save(CuentaCobrar, nuevaCuentaCobrar);
          }
        });

        return this.buscarPorId(id_venta);
      }
    }

    await this.ventasRepositorio.save(venta);

    return this.buscarPorId(id_venta);
  }

  async desactivar(id_venta: number): Promise<{ mensaje: string }> {
    const venta = await this.buscarPorId(id_venta);

    venta.activo = 0;

    await this.ventasRepositorio.save(venta);

    return {
      mensaje: `Venta con ID ${id_venta} desactivada correctamente.`,
    };
  }

  async activar(id_venta: number): Promise<{ mensaje: string }> {
    const venta = await this.buscarPorId(id_venta);

    venta.activo = 1;

    await this.ventasRepositorio.save(venta);

    return {
      mensaje: `Venta con ID ${id_venta} activada correctamente.`,
    };
  }

  async eliminar(id_venta: number): Promise<{ mensaje: string }> {
    const venta = await this.buscarPorId(id_venta);

    await this.dataSource.transaction(async (manager) => {
      await manager.delete(DetalleVenta, {
        id_venta: venta.id_venta,
      });

      await manager.delete(CuentaCobrar, {
        id_venta: venta.id_venta,
      });

      await manager.delete(Venta, {
        id_venta: venta.id_venta,
      });
    });

    return {
      mensaje: `Venta con ID ${id_venta} eliminada correctamente.`,
    };
  }
}