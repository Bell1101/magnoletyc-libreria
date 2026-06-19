import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { AjusteInventario } from './entidades/ajuste-inventario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { MovimientoInventario } from '../movimientos-inventario/entidades/movimiento-inventario.entity';
import { CrearAjusteInventarioDto } from './dto/crear-ajuste-inventario.dto';
import { ActualizarAjusteInventarioDto } from './dto/actualizar-ajuste-inventario.dto';

@Injectable()
export class AjustesInventarioService {
  constructor(
    @InjectRepository(AjusteInventario)
    private readonly ajustesRepositorio: Repository<AjusteInventario>,

    @InjectRepository(Producto)
    private readonly productosRepositorio: Repository<Producto>,

    @InjectRepository(StockSucursal)
    private readonly stockSucursalesRepositorio: Repository<StockSucursal>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,

    @InjectRepository(MovimientoInventario)
    private readonly movimientosRepositorio: Repository<MovimientoInventario>,

    private readonly dataSource: DataSource,
  ) {}

  async listar(): Promise<AjusteInventario[]> {
    return this.ajustesRepositorio.find({
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
      order: {
        id_ajuste: 'DESC',
      },
    });
  }

  async listarPorProducto(id_producto: number): Promise<AjusteInventario[]> {
    return this.ajustesRepositorio.find({
      where: {
        id_producto,
      },
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
      order: {
        id_ajuste: 'DESC',
      },
    });
  }

  async listarPorStock(id_stock: number): Promise<AjusteInventario[]> {
    return this.ajustesRepositorio.find({
      where: {
        id_stock,
      },
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
      order: {
        id_ajuste: 'DESC',
      },
    });
  }

  async buscarPorId(id_ajuste: number): Promise<AjusteInventario> {
    const ajuste = await this.ajustesRepositorio.findOne({
      where: {
        id_ajuste,
      },
      relations: {
        producto: true,
        stock_sucursal: true,
        usuario: true,
      },
    });

    if (!ajuste) {
      throw new NotFoundException(
        `Ajuste de inventario con ID ${id_ajuste} no encontrado.`,
      );
    }

    return ajuste;
  }

  async crear(datos: CrearAjusteInventarioDto): Promise<AjusteInventario> {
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

    if (datos.cantidad < 0 && Number(stockSucursal.stock) < Math.abs(datos.cantidad)) {
      throw new BadRequestException(
        `No se puede ajustar. Stock insuficiente. Stock actual: ${stockSucursal.stock}`,
      );
    }

    return this.dataSource.transaction(async (manager) => {
      const nuevoAjuste = manager.create(AjusteInventario, {
        id_producto: datos.id_producto,
        id_stock: datos.id_stock,
        id_usuario: datos.id_usuario,
        cantidad: datos.cantidad,
        motivo: datos.motivo.trim(),
      });

      const ajusteGuardado = await manager.save(AjusteInventario, nuevoAjuste);

      stockSucursal.stock = Number(stockSucursal.stock) + Number(datos.cantidad);

      await manager.save(StockSucursal, stockSucursal);

      const nuevoMovimiento = manager.create(MovimientoInventario, {
        id_producto: datos.id_producto,
        id_stock: datos.id_stock,
        id_usuario: datos.id_usuario,
        cantidad: datos.cantidad,
        motivo: `Ajuste de inventario - ${datos.motivo.trim()}`,
      });

      await manager.save(MovimientoInventario, nuevoMovimiento);

      const ajusteCompleto = await manager.findOne(AjusteInventario, {
        where: {
          id_ajuste: ajusteGuardado.id_ajuste,
        },
        relations: {
          producto: true,
          stock_sucursal: true,
          usuario: true,
        },
      });

      if (!ajusteCompleto) {
        throw new NotFoundException(
          `Ajuste de inventario con ID ${ajusteGuardado.id_ajuste} no encontrado.`,
        );
      }

      return ajusteCompleto;
    });
  }

  async actualizar(
    id_ajuste: number,
    datos: ActualizarAjusteInventarioDto,
  ): Promise<AjusteInventario> {
    const ajuste = await this.buscarPorId(id_ajuste);

    if (datos.motivo !== undefined) {
      ajuste.motivo = datos.motivo.trim();
    }

    await this.ajustesRepositorio.save(ajuste);

    return this.buscarPorId(id_ajuste);
  }

  async eliminar(id_ajuste: number): Promise<{ mensaje: string }> {
    const ajuste = await this.buscarPorId(id_ajuste);

    await this.ajustesRepositorio.remove(ajuste);

    return {
      mensaje: `Ajuste de inventario con ID ${id_ajuste} eliminado correctamente.`,
    };
  }
}