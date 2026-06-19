import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { Compra } from './entidades/compra.entity';
import { DetalleCompra } from './entidades/detalle-compra.entity';
import { Proveedor } from '../proveedores/entidades/proveedor.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { MetodoPago } from '../metodos-pago/entidades/metodo-pago.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { MovimientoInventario } from '../movimientos-inventario/entidades/movimiento-inventario.entity';
import { CuentaPagar } from '../cuentas-pagar/entidades/cuenta-pagar.entity';
import { Tienda } from '../tiendas/entidades/tienda.entity';
import { CrearCompraDto } from './dto/crear-compra.dto';
import { ActualizarCompraDto } from './dto/actualizar-compra.dto';

@Injectable()
export class ComprasService {
  constructor(
    @InjectRepository(Compra)
    private readonly comprasRepositorio: Repository<Compra>,

    @InjectRepository(DetalleCompra)
    private readonly detallesRepositorio: Repository<DetalleCompra>,

    @InjectRepository(Proveedor)
    private readonly proveedoresRepositorio: Repository<Proveedor>,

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

    @InjectRepository(CuentaPagar)
    private readonly cuentasPagarRepositorio: Repository<CuentaPagar>,

    @InjectRepository(Tienda)
    private readonly tiendasRepositorio: Repository<Tienda>,

    private readonly dataSource: DataSource,
  ) {}

  async listar(): Promise<Compra[]> {
    return this.comprasRepositorio.find({
      relations: {
        proveedor: true,
        usuario: true,
        metodo_pago: true,
        detalles: {
          producto: true,
          stock_sucursal: {
            tienda: true,
          },
        },
      },
      order: {
        id_compra: 'DESC',
      },
    });
  }

  async listarActivas(): Promise<Compra[]> {
    return this.comprasRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        proveedor: true,
        usuario: true,
        metodo_pago: true,
        detalles: {
          producto: true,
          stock_sucursal: {
            tienda: true,
          },
        },
      },
      order: {
        id_compra: 'DESC',
      },
    });
  }

  async buscarPorId(id_compra: number): Promise<Compra> {
    const compra = await this.comprasRepositorio.findOne({
      where: {
        id_compra,
      },
      relations: {
        proveedor: true,
        usuario: true,
        metodo_pago: true,
        detalles: {
          producto: true,
          stock_sucursal: {
            tienda: true,
          },
        },
      },
    });

    if (!compra) {
      throw new NotFoundException(`Compra con ID ${id_compra} no encontrada.`);
    }

    return compra;
  }

  async crear(datos: CrearCompraDto): Promise<Compra> {
    if (!datos.detalles || datos.detalles.length === 0) {
      throw new BadRequestException(
        'Debe enviar al menos un producto en la compra.',
      );
    }

    const proveedorPorPagar = datos.proveedor_por_pagar ?? 0;

    const proveedor = await this.proveedoresRepositorio.findOne({
      where: {
        id_proveedor: datos.id_proveedor,
        activo: 1,
      },
    });

    if (!proveedor) {
      throw new NotFoundException(
        `Proveedor activo con ID ${datos.id_proveedor} no encontrado.`,
      );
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

    let tiendaCompra: Tienda | null = null;

    if (datos.id_tienda !== undefined) {
      tiendaCompra = await this.tiendasRepositorio.findOne({
        where: {
          id_tienda: datos.id_tienda,
          activo: 1,
        },
      });

      if (!tiendaCompra) {
        throw new NotFoundException(
          `Tienda activa con ID ${datos.id_tienda} no encontrada.`,
        );
      }
    } else {
      tiendaCompra =
        (await this.tiendasRepositorio.findOne({
          where: {
            nombre_tienda: 'TIENDA PRINCIPAL',
            activo: 1,
          },
        })) ||
        (await this.tiendasRepositorio.findOne({
          where: {
            id_tienda: 1,
            activo: 1,
          },
        })) ||
        (await this.tiendasRepositorio.findOne({
          where: {
            activo: 1,
          },
          order: {
            id_tienda: 'ASC',
          },
        }));
    }

    return this.dataSource.transaction(async (manager) => {
      let totalCompra = 0;

      const nuevaCompra = manager.create(Compra, {
        id_proveedor: datos.id_proveedor,
        id_usuario: datos.id_usuario,
        id_metodo_pago: datos.id_metodo_pago ?? null,
        total: 0,
        observacion: datos.observacion ?? null,
        proveedor_por_pagar: proveedorPorPagar,
        fecha_compra: new Date(),
        fecha_pago: proveedorPorPagar === 1 ? null : new Date(),
        activo: 1,
      });

      const compraGuardada = await manager.save(Compra, nuevaCompra);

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
        } else if (tiendaCompra) {
          stockSucursal = await manager.findOne(StockSucursal, {
            where: {
              id_producto: detalle.id_producto,
              id_tienda: tiendaCompra.id_tienda,
              activo: 1,
            },
            order: {
              id_stock: 'ASC',
            },
          });

          if (!stockSucursal) {
            stockSucursal = manager.create(StockSucursal, {
              id_producto: detalle.id_producto,
              id_tienda: tiendaCompra.id_tienda,
              nombre_sucursal: tiendaCompra.nombre_tienda.trim().toUpperCase(),
              stock: 0,
              area: null,
              activo: 1,
            });

            stockSucursal = await manager.save(StockSucursal, stockSucursal);
          }
        } else {
          stockSucursal = await manager.findOne(StockSucursal, {
            where: {
              id_producto: detalle.id_producto,
              activo: 1,
            },
            order: {
              id_stock: 'ASC',
            },
          });

          if (!stockSucursal) {
            stockSucursal = manager.create(StockSucursal, {
              id_producto: detalle.id_producto,
              id_tienda: null,
              nombre_sucursal: 'TIENDA PRINCIPAL',
              stock: 0,
              area: null,
              activo: 1,
            });

            stockSucursal = await manager.save(StockSucursal, stockSucursal);
          }
        }

        const cantidad = Number(detalle.cantidad);
        const precioCompra = Number(detalle.precio_compra);
        const subtotal = cantidad * precioCompra;

        producto.precio_compra = precioCompra;

        const margenGanancia = Number(producto.margen_ganancia || 0);
        const nuevoPrecioVenta =
          precioCompra + (precioCompra * margenGanancia) / 100;

        producto.precio_venta = Number(nuevoPrecioVenta.toFixed(2));

        await manager.save(Producto, producto);

        totalCompra += subtotal;

        const nuevoDetalle = manager.create(DetalleCompra, {
          id_compra: compraGuardada.id_compra,
          id_producto: detalle.id_producto,
          id_stock: stockSucursal.id_stock,
          cantidad,
          precio_compra: precioCompra,
          subtotal,
        });

        await manager.save(DetalleCompra, nuevoDetalle);

        stockSucursal.stock = Number(stockSucursal.stock) + cantidad;

        await manager.save(StockSucursal, stockSucursal);

        const nuevoMovimiento = manager.create(MovimientoInventario, {
          id_producto: detalle.id_producto,
          id_stock: stockSucursal.id_stock,
          id_usuario: datos.id_usuario,
          cantidad,
          motivo: `Compra de mercadería - Compra #${compraGuardada.id_compra}`,
        });

        await manager.save(MovimientoInventario, nuevoMovimiento);
      }

      compraGuardada.total = totalCompra;

      await manager.save(Compra, compraGuardada);

      if (proveedorPorPagar === 1) {
        const nuevaCuentaPagar = manager.create(CuentaPagar, {
          id_compra: compraGuardada.id_compra,
          id_proveedor: compraGuardada.id_proveedor,
          monto_total: totalCompra,
          saldo: totalCompra,
          fecha_de_pago: null,
          activo: 1,
        });

        await manager.save(CuentaPagar, nuevaCuentaPagar);
      }

      const compraCompleta = await manager.findOne(Compra, {
        where: {
          id_compra: compraGuardada.id_compra,
        },
        relations: {
          proveedor: true,
          usuario: true,
          metodo_pago: true,
          detalles: {
            producto: true,
            stock_sucursal: {
              tienda: true,
            },
          },
        },
      });

      if (!compraCompleta) {
        throw new NotFoundException(
          `Compra con ID ${compraGuardada.id_compra} no encontrada.`,
        );
      }

      return compraCompleta;
    });
  }

  async actualizar(
    id_compra: number,
    datos: ActualizarCompraDto,
  ): Promise<Compra> {
    const compra = await this.buscarPorId(id_compra);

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

      compra.id_metodo_pago = datos.id_metodo_pago;
    }

    if (datos.observacion !== undefined) {
      compra.observacion = datos.observacion;
    }

    if (datos.proveedor_por_pagar !== undefined) {
      compra.proveedor_por_pagar = datos.proveedor_por_pagar;

      if (datos.proveedor_por_pagar === 0) {
        if (compra.fecha_pago === null) {
          compra.fecha_pago = new Date();
        }

        await this.dataSource.transaction(async (manager) => {
          await manager.save(Compra, compra);

          await manager.update(
            CuentaPagar,
            {
              id_compra: compra.id_compra,
              activo: 1,
            },
            {
              saldo: 0,
              fecha_de_pago: new Date(),
              activo: 0,
            },
          );
        });

        return this.buscarPorId(id_compra);
      }

      if (datos.proveedor_por_pagar === 1) {
        compra.fecha_pago = null;

        await this.dataSource.transaction(async (manager) => {
          await manager.save(Compra, compra);

          const cuentaActiva = await manager.findOne(CuentaPagar, {
            where: {
              id_compra: compra.id_compra,
              activo: 1,
            },
          });

          if (!cuentaActiva) {
            const nuevaCuentaPagar = manager.create(CuentaPagar, {
              id_compra: compra.id_compra,
              id_proveedor: compra.id_proveedor,
              monto_total: Number(compra.total),
              saldo: Number(compra.total),
              fecha_de_pago: null,
              activo: 1,
            });

            await manager.save(CuentaPagar, nuevaCuentaPagar);
          }
        });

        return this.buscarPorId(id_compra);
      }
    }

    await this.comprasRepositorio.save(compra);

    return this.buscarPorId(id_compra);
  }

  async desactivar(id_compra: number): Promise<{ mensaje: string }> {
    const compra = await this.buscarPorId(id_compra);

    compra.activo = 0;

    await this.comprasRepositorio.save(compra);

    return {
      mensaje: `Compra con ID ${id_compra} desactivada correctamente.`,
    };
  }

  async activar(id_compra: number): Promise<{ mensaje: string }> {
    const compra = await this.buscarPorId(id_compra);

    compra.activo = 1;

    await this.comprasRepositorio.save(compra);

    return {
      mensaje: `Compra con ID ${id_compra} activada correctamente.`,
    };
  }

  async eliminar(id_compra: number): Promise<{ mensaje: string }> {
    const compra = await this.buscarPorId(id_compra);

    await this.dataSource.transaction(async (manager) => {
      await manager.delete(DetalleCompra, {
        id_compra: compra.id_compra,
      });

      await manager.delete(CuentaPagar, {
        id_compra: compra.id_compra,
      });

      await manager.delete(Compra, {
        id_compra: compra.id_compra,
      });
    });

    return {
      mensaje: `Compra con ID ${id_compra} eliminada correctamente.`,
    };
  }
}