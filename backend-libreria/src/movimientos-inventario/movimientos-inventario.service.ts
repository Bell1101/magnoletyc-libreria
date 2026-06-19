import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MovimientoInventario } from './entidades/movimiento-inventario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { CrearMovimientoInventarioDto } from './dto/crear-movimiento-inventario.dto';
import { ActualizarMovimientoInventarioDto } from './dto/actualizar-movimiento-inventario.dto';

@Injectable()
export class MovimientosInventarioService {
  constructor(
    @InjectRepository(MovimientoInventario)
    private readonly movimientosRepositorio: Repository<MovimientoInventario>,

    @InjectRepository(Producto)
    private readonly productosRepositorio: Repository<Producto>,

    @InjectRepository(StockSucursal)
    private readonly stockSucursalesRepositorio: Repository<StockSucursal>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,
  ) {}

  async listar(): Promise<MovimientoInventario[]> {
    return this.movimientosRepositorio.find({
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
      order: {
        id_movimiento: 'DESC',
      },
    });
  }

  async listarPorProducto(id_producto: number): Promise<MovimientoInventario[]> {
    return this.movimientosRepositorio.find({
      where: {
        id_producto,
      },
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
      order: {
        id_movimiento: 'DESC',
      },
    });
  }

  async listarPorStock(id_stock: number): Promise<MovimientoInventario[]> {
    return this.movimientosRepositorio.find({
      where: {
        id_stock,
      },
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
      order: {
        id_movimiento: 'DESC',
      },
    });
  }

  async buscarPorId(id_movimiento: number): Promise<MovimientoInventario> {
    const movimiento = await this.movimientosRepositorio.findOne({
      where: {
        id_movimiento,
      },
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
    });

    if (!movimiento) {
      throw new NotFoundException(
        `Movimiento de inventario con ID ${id_movimiento} no encontrado.`,
      );
    }

    return movimiento;
  }

  async crear(
    datos: CrearMovimientoInventarioDto,
  ): Promise<MovimientoInventario> {
    if (datos.cantidad === 0) {
      throw new BadRequestException('La cantidad no puede ser 0.');
    }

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

    const stockSucursal = await this.stockSucursalesRepositorio.findOne({
      where: {
        id_stock: datos.id_stock,
        id_producto: datos.id_producto,
        activo: 1,
      },
    });

    if (!stockSucursal) {
      throw new NotFoundException(
        `Stock activo con ID ${datos.id_stock} para el producto ${datos.id_producto} no encontrado.`,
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

    const nuevoMovimiento = this.movimientosRepositorio.create({
      id_producto: datos.id_producto,
      id_stock: datos.id_stock,
      id_usuario: datos.id_usuario,
      cantidad: datos.cantidad,
      motivo: datos.motivo.trim(),
    });

    return this.movimientosRepositorio.save(nuevoMovimiento);
  }

  async actualizar(
    id_movimiento: number,
    datos: ActualizarMovimientoInventarioDto,
  ): Promise<MovimientoInventario> {
    const movimiento = await this.buscarPorId(id_movimiento);

    if (datos.motivo !== undefined) {
      movimiento.motivo = datos.motivo.trim();
    }

    await this.movimientosRepositorio.save(movimiento);

    return this.buscarPorId(id_movimiento);
  }

  async eliminar(id_movimiento: number): Promise<{ mensaje: string }> {
    const movimiento = await this.buscarPorId(id_movimiento);

    await this.movimientosRepositorio.remove(movimiento);

    return {
      mensaje: `Movimiento de inventario con ID ${id_movimiento} eliminado correctamente.`,
    };
  }
}