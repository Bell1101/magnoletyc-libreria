import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MetodoPago } from './entidades/metodo-pago.entity';
import { CrearMetodoPagoDto } from './dto/crear-metodo-pago.dto';
import { ActualizarMetodoPagoDto } from './dto/actualizar-metodo-pago.dto';

@Injectable()
export class MetodosPagoService {
  constructor(
    @InjectRepository(MetodoPago)
    private readonly metodosPagoRepositorio: Repository<MetodoPago>,
  ) {}

  async listar(): Promise<MetodoPago[]> {
    return this.metodosPagoRepositorio.find({
      order: {
        id_metodo_pago: 'ASC',
      },
    });
  }

  async listarActivos(): Promise<MetodoPago[]> {
    return this.metodosPagoRepositorio.find({
      where: {
        activo: 1,
      },
      order: {
        id_metodo_pago: 'ASC',
      },
    });
  }

  async buscarPorId(id_metodo_pago: number): Promise<MetodoPago> {
    const metodoPago = await this.metodosPagoRepositorio.findOne({
      where: {
        id_metodo_pago,
      },
    });

    if (!metodoPago) {
      throw new NotFoundException(
        `Método de pago con ID ${id_metodo_pago} no encontrado.`,
      );
    }

    return metodoPago;
  }

  async crear(datos: CrearMetodoPagoDto): Promise<MetodoPago> {
    const nombreNormalizado = datos.nombre.trim().toUpperCase();

    const existe = await this.metodosPagoRepositorio.findOne({
      where: {
        nombre: nombreNormalizado,
      },
    });

    if (existe) {
      throw new BadRequestException(
        `El método de pago ${nombreNormalizado} ya existe.`,
      );
    }

    const nuevoMetodoPago = this.metodosPagoRepositorio.create({
      nombre: nombreNormalizado,
      activo: 1,
    });

    return this.metodosPagoRepositorio.save(nuevoMetodoPago);
  }

  async actualizar(
    id_metodo_pago: number,
    datos: ActualizarMetodoPagoDto,
  ): Promise<MetodoPago> {
    const metodoPago = await this.buscarPorId(id_metodo_pago);

    if (datos.nombre !== undefined) {
      const nombreNormalizado = datos.nombre.trim().toUpperCase();

      const existe = await this.metodosPagoRepositorio.findOne({
        where: {
          nombre: nombreNormalizado,
        },
      });

      if (existe && existe.id_metodo_pago !== id_metodo_pago) {
        throw new BadRequestException(
          `El método de pago ${nombreNormalizado} ya existe.`,
        );
      }

      metodoPago.nombre = nombreNormalizado;
    }

    await this.metodosPagoRepositorio.save(metodoPago);

    return this.buscarPorId(id_metodo_pago);
  }

  async desactivar(id_metodo_pago: number): Promise<{ mensaje: string }> {
    const metodoPago = await this.buscarPorId(id_metodo_pago);

    metodoPago.activo = 0;

    await this.metodosPagoRepositorio.save(metodoPago);

    return {
      mensaje: `Método de pago con ID ${id_metodo_pago} desactivado correctamente.`,
    };
  }

  async activar(id_metodo_pago: number): Promise<{ mensaje: string }> {
    const metodoPago = await this.buscarPorId(id_metodo_pago);

    metodoPago.activo = 1;

    await this.metodosPagoRepositorio.save(metodoPago);

    return {
      mensaje: `Método de pago con ID ${id_metodo_pago} activado correctamente.`,
    };
  }

  async eliminar(id_metodo_pago: number): Promise<{ mensaje: string }> {
    const metodoPago = await this.buscarPorId(id_metodo_pago);

    await this.metodosPagoRepositorio.remove(metodoPago);

    return {
      mensaje: `Método de pago con ID ${id_metodo_pago} eliminado correctamente.`,
    };
  }
}