import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';

import { StockSucursal } from './entidades/stock-sucursal.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { Tienda } from '../tiendas/entidades/tienda.entity';
import { CrearStockSucursalDto } from './dto/crear-stock-sucursal.dto';
import { ActualizarStockSucursalDto } from './dto/actualizar-stock-sucursal.dto';

@Injectable()
export class StockSucursalesService {
  constructor(
    @InjectRepository(StockSucursal)
    private readonly stockSucursalesRepositorio: Repository<StockSucursal>,

    @InjectRepository(Producto)
    private readonly productosRepositorio: Repository<Producto>,

    @InjectRepository(Tienda)
    private readonly tiendasRepositorio: Repository<Tienda>,
  ) {}

  async listar(): Promise<StockSucursal[]> {
    return this.stockSucursalesRepositorio.find({
      relations: {
        producto: true,
        tienda: true,
      },
      order: {
        id_stock: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<StockSucursal[]> {
    return this.stockSucursalesRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        producto: true,
        tienda: true,
      },
      order: {
        id_stock: 'DESC',
      },
    });
  }

  async listarPorProducto(id_producto: number): Promise<StockSucursal[]> {
    return this.stockSucursalesRepositorio.find({
      where: {
        id_producto,
        activo: 1,
      },
      relations: {
        producto: true,
        tienda: true,
      },
      order: {
        id_stock: 'ASC',
      },
    });
  }

  async obtenerStockTotalProducto(
    id_producto: number,
  ): Promise<{ id_producto: number; stock_total: number }> {
    const producto = await this.productosRepositorio.findOne({
      where: {
        id_producto,
        activo: 1,
      },
    });

    if (!producto) {
      throw new NotFoundException(
        `Producto activo con ID ${id_producto} no encontrado.`,
      );
    }

    const registrosStock = await this.stockSucursalesRepositorio.find({
      where: {
        id_producto,
        activo: 1,
      },
    });

    const stockTotal = registrosStock.reduce((total, registro) => {
      return total + Number(registro.stock);
    }, 0);

    return {
      id_producto,
      stock_total: stockTotal,
    };
  }

  async buscarPorId(id_stock: number): Promise<StockSucursal> {
    const stockSucursal = await this.stockSucursalesRepositorio.findOne({
      where: {
        id_stock,
      },
      relations: {
        producto: true,
        tienda: true,
      },
    });

    if (!stockSucursal) {
      throw new NotFoundException(
        `Registro de stock con ID ${id_stock} no encontrado.`,
      );
    }

    return stockSucursal;
  }

  async crear(datos: CrearStockSucursalDto): Promise<StockSucursal> {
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

    let tienda: Tienda | null = null;

    if (datos.id_tienda !== undefined) {
      tienda = await this.tiendasRepositorio.findOne({
        where: {
          id_tienda: datos.id_tienda,
          activo: 1,
        },
      });

      if (!tienda) {
        throw new NotFoundException(
          `Tienda activa con ID ${datos.id_tienda} no encontrada.`,
        );
      }
    }

    if (!tienda && !datos.nombre_sucursal?.trim()) {
      throw new BadRequestException(
        'Debes enviar id_tienda o nombre_sucursal para crear el stock.',
      );
    }

    const nombreSucursalNormalizado = tienda
      ? tienda.nombre_tienda.trim().toUpperCase()
      : datos.nombre_sucursal!.trim().toUpperCase();

    const areaNormalizada = datos.area
      ? datos.area.trim().toUpperCase()
      : null;

    const existe = await this.stockSucursalesRepositorio.findOne({
      where: tienda
        ? {
            id_producto: datos.id_producto,
            id_tienda: tienda.id_tienda,
            area: areaNormalizada === null ? IsNull() : areaNormalizada,
          }
        : {
            id_producto: datos.id_producto,
            nombre_sucursal: nombreSucursalNormalizado,
            area: areaNormalizada === null ? IsNull() : areaNormalizada,
          },
    });

    if (existe) {
      throw new BadRequestException(
        'Ya existe un registro de stock para ese producto, tienda/sucursal y área.',
      );
    }

    const nuevoStockSucursal = this.stockSucursalesRepositorio.create({
      id_producto: datos.id_producto,
      id_tienda: tienda ? tienda.id_tienda : null,
      nombre_sucursal: nombreSucursalNormalizado,
      stock: datos.stock,
      area: areaNormalizada,
      activo: 1,
    });

    return this.stockSucursalesRepositorio.save(nuevoStockSucursal);
  }

  async actualizar(
    id_stock: number,
    datos: ActualizarStockSucursalDto,
  ): Promise<StockSucursal> {
    const stockSucursal = await this.buscarPorId(id_stock);

    if (datos.id_tienda !== undefined) {
      const tienda = await this.tiendasRepositorio.findOne({
        where: {
          id_tienda: datos.id_tienda,
          activo: 1,
        },
      });

      if (!tienda) {
        throw new NotFoundException(
          `Tienda activa con ID ${datos.id_tienda} no encontrada.`,
        );
      }

      stockSucursal.id_tienda = tienda.id_tienda;
      stockSucursal.nombre_sucursal = tienda.nombre_tienda.trim().toUpperCase();
    }

    if (datos.nombre_sucursal !== undefined && datos.id_tienda === undefined) {
      stockSucursal.nombre_sucursal = datos.nombre_sucursal
        .trim()
        .toUpperCase();
    }

    if (datos.stock !== undefined) {
      stockSucursal.stock = datos.stock;
    }

    if (datos.area !== undefined) {
      stockSucursal.area = datos.area.trim()
        ? datos.area.trim().toUpperCase()
        : null;
    }

    await this.stockSucursalesRepositorio.save(stockSucursal);

    return this.buscarPorId(id_stock);
  }

  async aumentarStock(
    id_stock: number,
    cantidad: number,
  ): Promise<StockSucursal> {
    if (cantidad <= 0) {
      throw new BadRequestException('La cantidad debe ser mayor a 0.');
    }

    const stockSucursal = await this.buscarPorId(id_stock);

    if (stockSucursal.activo !== 1) {
      throw new BadRequestException('El registro de stock no está activo.');
    }

    stockSucursal.stock = Number(stockSucursal.stock) + cantidad;

    await this.stockSucursalesRepositorio.save(stockSucursal);

    return this.buscarPorId(id_stock);
  }

  async disminuirStock(
    id_stock: number,
    cantidad: number,
  ): Promise<StockSucursal> {
    if (cantidad <= 0) {
      throw new BadRequestException('La cantidad debe ser mayor a 0.');
    }

    const stockSucursal = await this.buscarPorId(id_stock);

    if (stockSucursal.activo !== 1) {
      throw new BadRequestException('El registro de stock no está activo.');
    }

    if (Number(stockSucursal.stock) < cantidad) {
      throw new BadRequestException(
        `Stock insuficiente. Stock actual: ${stockSucursal.stock}`,
      );
    }

    stockSucursal.stock = Number(stockSucursal.stock) - cantidad;

    await this.stockSucursalesRepositorio.save(stockSucursal);

    return this.buscarPorId(id_stock);
  }

  async desactivar(id_stock: number): Promise<{ mensaje: string }> {
    const stockSucursal = await this.buscarPorId(id_stock);

    stockSucursal.activo = 0;

    await this.stockSucursalesRepositorio.save(stockSucursal);

    return {
      mensaje: `Registro de stock con ID ${id_stock} desactivado correctamente.`,
    };
  }

  async activar(id_stock: number): Promise<{ mensaje: string }> {
    const stockSucursal = await this.buscarPorId(id_stock);

    stockSucursal.activo = 1;

    await this.stockSucursalesRepositorio.save(stockSucursal);

    return {
      mensaje: `Registro de stock con ID ${id_stock} activado correctamente.`,
    };
  }

  async eliminar(id_stock: number): Promise<{ mensaje: string }> {
    const stockSucursal = await this.buscarPorId(id_stock);

    await this.stockSucursalesRepositorio.remove(stockSucursal);

    return {
      mensaje: `Registro de stock con ID ${id_stock} eliminado correctamente.`,
    };
  }
}