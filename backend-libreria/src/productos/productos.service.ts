import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Producto } from './entidades/producto.entity';
import { Unidad } from '../unidades/entidades/unidad.entity';
import { Categoria } from '../categorias/entidades/categoria.entity';
import { CrearProductoDto } from './dto/crear-producto.dto';
import { ActualizarProductoDto } from './dto/actualizar-producto.dto';
import { HistorialPreciosService } from '../historial-precios/historial-precios.service';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productosRepositorio: Repository<Producto>,

    @InjectRepository(Unidad)
    private readonly unidadesRepositorio: Repository<Unidad>,

    @InjectRepository(Categoria)
    private readonly categoriasRepositorio: Repository<Categoria>,

    private readonly historialPreciosService: HistorialPreciosService,
  ) {}

  private calcularPrecioVenta(
    precioCompra: number,
    margenGanancia: number,
  ): number {
    const precioVenta = precioCompra + (precioCompra * margenGanancia) / 100;
    return Number(precioVenta.toFixed(2));
  }

  private calcularMargenGanancia(
    precioCompra: number,
    precioVenta: number,
  ): number {
    if (precioCompra <= 0) {
      return 0;
    }

    const margen = ((precioVenta - precioCompra) / precioCompra) * 100;
    return Number(margen.toFixed(2));
  }

  async listar(): Promise<Producto[]> {
    return this.productosRepositorio.find({
      relations: {
        unidad: true,
        categoria_relacion: true,
      },
      order: {
        id_producto: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<Producto[]> {
    return this.productosRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        unidad: true,
        categoria_relacion: true,
      },
      order: {
        id_producto: 'DESC',
      },
    });
  }

  async buscarPorId(id_producto: number): Promise<Producto> {
    const producto = await this.productosRepositorio.findOne({
      where: {
        id_producto,
      },
      relations: {
        unidad: true,
        categoria_relacion: true,
      },
    });

    if (!producto) {
      throw new NotFoundException(
        `Producto con ID ${id_producto} no encontrado.`,
      );
    }

    return producto;
  }

  async crear(datos: CrearProductoDto): Promise<Producto> {
    const unidad = await this.unidadesRepositorio.findOne({
      where: {
        id_unidad: datos.id_unidad,
        activo: 1,
      },
    });

    if (!unidad) {
      throw new NotFoundException(
        `Unidad activa con ID ${datos.id_unidad} no encontrada.`,
      );
    }

    let categoria: Categoria | null = null;
    let nombreCategoriaTexto: string | null = datos.categoria?.trim() ?? null;

    if (datos.id_categoria !== undefined) {
      categoria = await this.categoriasRepositorio.findOne({
        where: {
          id_categoria: datos.id_categoria,
          activo: 1,
        },
      });

      if (!categoria) {
        throw new NotFoundException(
          `Categoría activa con ID ${datos.id_categoria} no encontrada.`,
        );
      }

      nombreCategoriaTexto = categoria.nombre_categoria;
    }

    const precioCompra = Number(datos.precio_compra);
    const margenGanancia = Number(datos.margen_ganancia ?? 0);

    const precioVenta =
      datos.precio_venta !== undefined
        ? Number(datos.precio_venta)
        : this.calcularPrecioVenta(precioCompra, margenGanancia);

    const margenFinal =
      datos.margen_ganancia !== undefined
        ? margenGanancia
        : this.calcularMargenGanancia(precioCompra, precioVenta);

    const nuevoProducto = this.productosRepositorio.create({
      nombre: datos.nombre.trim(),
      precio_compra: precioCompra,
      margen_ganancia: margenFinal,
      precio_venta: precioVenta,
      iva: Number(datos.iva ?? 0),
      stock_ideal: Number(datos.stock_ideal ?? 0),
      imagen: datos.imagen?.trim() ?? null,
      categoria: nombreCategoriaTexto,
      id_categoria: datos.id_categoria ?? null,
      marca: datos.marca?.trim() ?? null,
      codigo_mercado_virtual: datos.codigo_mercado_virtual?.trim() ?? null,
      codigo_barras: datos.codigo_barras?.trim() ?? null,
      id_unidad: datos.id_unidad,
      activo: 1,
    });

    const productoGuardado = await this.productosRepositorio.save(nuevoProducto);

    await this.historialPreciosService.registrarCambioPrecioProducto(
      productoGuardado,
    );

    return this.buscarPorId(productoGuardado.id_producto);
  }

  async actualizar(
    id_producto: number,
    datos: ActualizarProductoDto,
  ): Promise<Producto> {
    const producto = await this.buscarPorId(id_producto);

    if (datos.id_unidad !== undefined) {
      const unidad = await this.unidadesRepositorio.findOne({
        where: {
          id_unidad: datos.id_unidad,
          activo: 1,
        },
      });

      if (!unidad) {
        throw new NotFoundException(
          `Unidad activa con ID ${datos.id_unidad} no encontrada.`,
        );
      }

      producto.id_unidad = datos.id_unidad;
    }

    if (datos.id_categoria !== undefined) {
      const categoria = await this.categoriasRepositorio.findOne({
        where: {
          id_categoria: datos.id_categoria,
          activo: 1,
        },
      });

      if (!categoria) {
        throw new NotFoundException(
          `Categoría activa con ID ${datos.id_categoria} no encontrada.`,
        );
      }

      producto.id_categoria = datos.id_categoria;
      producto.categoria = categoria.nombre_categoria;
    }

    if (datos.nombre !== undefined) {
      producto.nombre = datos.nombre.trim();
    }

    if (datos.precio_compra !== undefined) {
      producto.precio_compra = Number(datos.precio_compra);
    }

    if (datos.margen_ganancia !== undefined) {
      producto.margen_ganancia = Number(datos.margen_ganancia);
    }

    if (datos.precio_venta !== undefined) {
      producto.precio_venta = Number(datos.precio_venta);
    }

    const cambioPrecioCompra = datos.precio_compra !== undefined;
    const cambioMargen = datos.margen_ganancia !== undefined;
    const cambioPrecioVenta = datos.precio_venta !== undefined;

    if ((cambioPrecioCompra || cambioMargen) && !cambioPrecioVenta) {
      producto.precio_venta = this.calcularPrecioVenta(
        Number(producto.precio_compra),
        Number(producto.margen_ganancia),
      );
    }

    if (cambioPrecioVenta && !cambioMargen) {
      producto.margen_ganancia = this.calcularMargenGanancia(
        Number(producto.precio_compra),
        Number(producto.precio_venta),
      );
    }

    if (datos.iva !== undefined) {
      producto.iva = Number(datos.iva);
    }

    if (datos.stock_ideal !== undefined) {
      producto.stock_ideal = Number(datos.stock_ideal);
    }

    if (datos.imagen !== undefined) {
      producto.imagen = datos.imagen.trim();
    }

    // Temporal: si todavía se envía categoria texto, se conserva
    if (datos.categoria !== undefined && datos.id_categoria === undefined) {
      producto.categoria = datos.categoria.trim();
    }

    if (datos.marca !== undefined) {
      producto.marca = datos.marca.trim();
    }

    if (datos.codigo_mercado_virtual !== undefined) {
      producto.codigo_mercado_virtual = datos.codigo_mercado_virtual.trim();
    }

    if (datos.codigo_barras !== undefined) {
      producto.codigo_barras = datos.codigo_barras.trim();
    }

    await this.productosRepositorio.save(producto);

    await this.historialPreciosService.registrarCambioPrecioProducto(producto);

    return this.buscarPorId(id_producto);
  }

  async desactivar(id_producto: number): Promise<{ mensaje: string }> {
    const producto = await this.buscarPorId(id_producto);

    producto.activo = 0;

    await this.productosRepositorio.save(producto);

    return {
      mensaje: `Producto con ID ${id_producto} desactivado correctamente.`,
    };
  }

  async activar(id_producto: number): Promise<{ mensaje: string }> {
    const producto = await this.buscarPorId(id_producto);

    producto.activo = 1;

    await this.productosRepositorio.save(producto);

    return {
      mensaje: `Producto con ID ${id_producto} activado correctamente.`,
    };
  }

  async eliminar(id_producto: number): Promise<{ mensaje: string }> {
    const producto = await this.buscarPorId(id_producto);

    await this.productosRepositorio.remove(producto);

    return {
      mensaje: `Producto con ID ${id_producto} eliminado correctamente.`,
    };
  }
}