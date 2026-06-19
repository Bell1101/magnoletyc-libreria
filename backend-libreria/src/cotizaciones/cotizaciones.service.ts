import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { Cotizacion } from './entidades/cotizacion.entity';
import { DetalleCotizacion } from './entidades/detalle-cotizacion.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Cliente } from '../clientes/entidades/cliente.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { CrearCotizacionDto } from './dto/crear-cotizacion.dto';
import { ActualizarCotizacionDto } from './dto/actualizar-cotizacion.dto';

@Injectable()
export class CotizacionesService {
  constructor(
    @InjectRepository(Cotizacion)
    private readonly cotizacionesRepositorio: Repository<Cotizacion>,

    @InjectRepository(DetalleCotizacion)
    private readonly detallesRepositorio: Repository<DetalleCotizacion>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,

    @InjectRepository(Cliente)
    private readonly clientesRepositorio: Repository<Cliente>,

    @InjectRepository(Producto)
    private readonly productosRepositorio: Repository<Producto>,

    private readonly dataSource: DataSource,
  ) {}

  async listar(): Promise<Cotizacion[]> {
    return this.cotizacionesRepositorio.find({
      relations: {
        usuario: true,
        cliente: true,
        detalles: {
          producto: true,
        },
      },
      order: {
        IdCotizacion: 'DESC',
      },
    });
  }

  async buscarPorId(IdCotizacion: number): Promise<Cotizacion> {
    const cotizacion = await this.cotizacionesRepositorio.findOne({
      where: {
        IdCotizacion,
      },
      relations: {
        usuario: true,
        cliente: true,
        detalles: {
          producto: true,
        },
      },
    });

    if (!cotizacion) {
      throw new NotFoundException(
        `Cotización con ID ${IdCotizacion} no encontrada.`,
      );
    }

    return cotizacion;
  }

  async crear(datos: CrearCotizacionDto): Promise<Cotizacion> {
    if (!datos.detalles || datos.detalles.length === 0) {
      throw new BadRequestException(
        'Debe enviar al menos un producto en la cotización.',
      );
    }

    const usuario = await this.usuariosRepositorio.findOne({
      where: {
        id_usuario: datos.IdUsuario,
        activo: 1,
      },
    });

    if (!usuario) {
      throw new NotFoundException(
        `Usuario activo con ID ${datos.IdUsuario} no encontrado.`,
      );
    }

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

    return this.dataSource.transaction(async (manager) => {
      let totalCotizacion = 0;

      const nuevaCotizacion = manager.create(Cotizacion, {
        IdUsuario: datos.IdUsuario,
        id_cliente: datos.id_cliente,
        DiasValidez: Number(datos.DiasValidez ?? 7),
        TiempoEntrega: datos.TiempoEntrega?.trim() ?? null,
        LugarEntrega: datos.LugarEntrega?.trim() ?? null,
        FormaPago: datos.FormaPago?.trim() ?? null,
        Total: 0,
      });

      const cotizacionGuardada = await manager.save(
        Cotizacion,
        nuevaCotizacion,
      );

      for (const detalle of datos.detalles) {
        const producto = await manager.findOne(Producto, {
          where: {
            id_producto: detalle.IdProducto,
            activo: 1,
          },
        });

        if (!producto) {
          throw new NotFoundException(
            `Producto activo con ID ${detalle.IdProducto} no encontrado.`,
          );
        }

        const cantidad = Number(detalle.Cantidad);

        const precio =
          detalle.Precio !== undefined
            ? Number(detalle.Precio)
            : Number(producto.precio_venta ?? producto.precio_compra);

        const descuento = Number(detalle.Descuento ?? 0);
        const iva = Number(detalle.IVA ?? 0);

        const subtotalSinDescuento = precio * cantidad;
        const subtotal = subtotalSinDescuento - descuento + iva;

        totalCotizacion += subtotal;

        const nuevoDetalle = manager.create(DetalleCotizacion, {
          IdCotizacion: cotizacionGuardada.IdCotizacion,
          IdProducto: detalle.IdProducto,
          Precio: precio,
          Cantidad: cantidad,
          Descuento: descuento,
          IVA: iva,
          Subtotal: subtotal,
        });

        await manager.save(DetalleCotizacion, nuevoDetalle);
      }

      cotizacionGuardada.Total = totalCotizacion;

      await manager.save(Cotizacion, cotizacionGuardada);

      const cotizacionCompleta = await manager.findOne(Cotizacion, {
        where: {
          IdCotizacion: cotizacionGuardada.IdCotizacion,
        },
        relations: {
          usuario: true,
          cliente: true,
          detalles: {
            producto: true,
          },
        },
      });

      if (!cotizacionCompleta) {
        throw new NotFoundException(
          `Cotización con ID ${cotizacionGuardada.IdCotizacion} no encontrada.`,
        );
      }

      return cotizacionCompleta;
    });
  }

  async actualizar(
    IdCotizacion: number,
    datos: ActualizarCotizacionDto,
  ): Promise<Cotizacion> {
    const cotizacion = await this.buscarPorId(IdCotizacion);

    if (datos.DiasValidez !== undefined) {
      cotizacion.DiasValidez = Number(datos.DiasValidez);
    }

    if (datos.TiempoEntrega !== undefined) {
      cotizacion.TiempoEntrega = datos.TiempoEntrega.trim();
    }

    if (datos.LugarEntrega !== undefined) {
      cotizacion.LugarEntrega = datos.LugarEntrega.trim();
    }

    if (datos.FormaPago !== undefined) {
      cotizacion.FormaPago = datos.FormaPago.trim();
    }

    await this.cotizacionesRepositorio.save(cotizacion);

    return this.buscarPorId(IdCotizacion);
  }

  async eliminar(IdCotizacion: number): Promise<{ mensaje: string }> {
    const cotizacion = await this.buscarPorId(IdCotizacion);

    await this.dataSource.transaction(async (manager) => {
      await manager.delete(DetalleCotizacion, {
        IdCotizacion: cotizacion.IdCotizacion,
      });

      await manager.delete(Cotizacion, {
        IdCotizacion: cotizacion.IdCotizacion,
      });
    });

    return {
      mensaje: `Cotización con ID ${IdCotizacion} eliminada correctamente.`,
    };
  }
}