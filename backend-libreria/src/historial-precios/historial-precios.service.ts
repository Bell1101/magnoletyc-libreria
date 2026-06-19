import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { HistorialPrecio } from './entidades/historial-precio.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { CrearHistorialPrecioDto } from './dto/crear-historial-precio.dto';

@Injectable()
export class HistorialPreciosService {
  constructor(
    @InjectRepository(HistorialPrecio)
    private readonly historialRepositorio: Repository<HistorialPrecio>,

    @InjectRepository(Producto)
    private readonly productosRepositorio: Repository<Producto>,
  ) {}

  async listar(): Promise<HistorialPrecio[]> {
    return this.historialRepositorio.find({
      relations: {
        producto: true,
      },
      order: {
        id_historial: 'DESC',
      },
    });
  }

  async listarPorProducto(id_producto: number): Promise<HistorialPrecio[]> {
    return this.historialRepositorio.find({
      where: {
        id_producto,
      },
      relations: {
        producto: true,
      },
      order: {
        id_historial: 'DESC',
      },
    });
  }

  async obtenerActivoPorProducto(
    id_producto: number,
  ): Promise<HistorialPrecio | null> {
    return this.historialRepositorio.findOne({
      where: {
        id_producto,
        activo: 1,
      },
      relations: {
        producto: true,
      },
      order: {
        id_historial: 'DESC',
      },
    });
  }

  async crear(datos: CrearHistorialPrecioDto): Promise<HistorialPrecio> {
    const producto = await this.productosRepositorio.findOne({
      where: {
        id_producto: datos.id_producto,
        activo: 1,
      },
    });

    if (!producto) {
      throw new NotFoundException(
        `Producto activo con ID ${datos.id_producto} no encontrado.`,
      );
    }

    await this.cerrarHistorialActivo(datos.id_producto);

    const nuevoHistorial = this.historialRepositorio.create({
      id_producto: datos.id_producto,
      precio_compra: Number(datos.precio_compra),
      precio_venta: Number(datos.precio_venta),
      margen_ganancia: Number(datos.margen_ganancia),
      fecha_inicio: new Date(),
      fecha_fin: null,
      activo: 1,
    });

    const historialGuardado = await this.historialRepositorio.save(
      nuevoHistorial,
    );

    return this.buscarPorId(historialGuardado.id_historial);
  }

  async registrarCambioPrecioProducto(producto: Producto): Promise<void> {
    const historialActivo = await this.obtenerActivoPorProducto(
      producto.id_producto,
    );

    const precioCompraNuevo = Number(producto.precio_compra);
    const precioVentaNuevo = Number(producto.precio_venta ?? 0);
    const margenNuevo = Number(producto.margen_ganancia ?? 0);

    if (historialActivo) {
      const mismoPrecioCompra =
        Number(historialActivo.precio_compra) === precioCompraNuevo;

      const mismoPrecioVenta =
        Number(historialActivo.precio_venta) === precioVentaNuevo;

      const mismoMargen =
        Number(historialActivo.margen_ganancia) === margenNuevo;

      if (mismoPrecioCompra && mismoPrecioVenta && mismoMargen) {
        return;
      }
    }

    await this.cerrarHistorialActivo(producto.id_producto);

    const nuevoHistorial = this.historialRepositorio.create({
      id_producto: producto.id_producto,
      precio_compra: precioCompraNuevo,
      precio_venta: precioVentaNuevo,
      margen_ganancia: margenNuevo,
      fecha_inicio: new Date(),
      fecha_fin: null,
      activo: 1,
    });

    await this.historialRepositorio.save(nuevoHistorial);
  }

  async cerrarHistorialActivo(id_producto: number): Promise<void> {
    const historialActivo = await this.historialRepositorio.findOne({
      where: {
        id_producto,
        activo: 1,
      },
      order: {
        id_historial: 'DESC',
      },
    });

    if (!historialActivo) {
      return;
    }

    historialActivo.activo = 0;
    historialActivo.fecha_fin = new Date();

    await this.historialRepositorio.save(historialActivo);
  }

  async buscarPorId(id_historial: number): Promise<HistorialPrecio> {
    const historial = await this.historialRepositorio.findOne({
      where: {
        id_historial,
      },
      relations: {
        producto: true,
      },
    });

    if (!historial) {
      throw new NotFoundException(
        `Historial de precio con ID ${id_historial} no encontrado.`,
      );
    }

    return historial;
  }

  async eliminar(id_historial: number): Promise<{ mensaje: string }> {
    const historial = await this.buscarPorId(id_historial);

    await this.historialRepositorio.remove(historial);

    return {
      mensaje: `Historial de precio con ID ${id_historial} eliminado correctamente.`,
    };
  }
}