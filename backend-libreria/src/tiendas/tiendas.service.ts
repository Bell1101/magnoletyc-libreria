import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Tienda } from './entidades/tienda.entity';
import { CrearTiendaDto } from './dto/crear-tienda.dto';
import { ActualizarTiendaDto } from './dto/actualizar-tienda.dto';

@Injectable()
export class TiendasService {
  constructor(
    @InjectRepository(Tienda)
    private readonly tiendasRepositorio: Repository<Tienda>,
  ) {}

  async listar(): Promise<Tienda[]> {
    return this.tiendasRepositorio.find({
      order: {
        id_tienda: 'ASC',
      },
    });
  }

  async listarActivas(): Promise<Tienda[]> {
    return this.tiendasRepositorio.find({
      where: {
        activo: 1,
      },
      order: {
        id_tienda: 'ASC',
      },
    });
  }

  async buscarPorId(id_tienda: number): Promise<Tienda> {
    const tienda = await this.tiendasRepositorio.findOne({
      where: {
        id_tienda,
      },
    });

    if (!tienda) {
      throw new NotFoundException(
        `Tienda con ID ${id_tienda} no encontrada.`,
      );
    }

    return tienda;
  }

  async crear(datos: CrearTiendaDto): Promise<Tienda> {
    const nombreNormalizado = datos.nombre_tienda.trim().toUpperCase();

    const existe = await this.tiendasRepositorio.findOne({
      where: {
        nombre_tienda: nombreNormalizado,
      },
    });

    if (existe) {
      throw new BadRequestException('Ya existe una tienda con ese nombre.');
    }

    const nuevaTienda = this.tiendasRepositorio.create({
      nombre_tienda: nombreNormalizado,
      direccion: datos.direccion?.trim() || null,
      activo: 1,
    });

    return this.tiendasRepositorio.save(nuevaTienda);
  }

  async actualizar(
    id_tienda: number,
    datos: ActualizarTiendaDto,
  ): Promise<Tienda> {
    const tienda = await this.buscarPorId(id_tienda);

    if (datos.nombre_tienda !== undefined) {
      const nombreNormalizado = datos.nombre_tienda.trim().toUpperCase();

      const existe = await this.tiendasRepositorio.findOne({
        where: {
          nombre_tienda: nombreNormalizado,
        },
      });

      if (existe && existe.id_tienda !== id_tienda) {
        throw new BadRequestException('Ya existe una tienda con ese nombre.');
      }

      tienda.nombre_tienda = nombreNormalizado;
    }

    if (datos.direccion !== undefined) {
      tienda.direccion = datos.direccion.trim() || null;
    }

    await this.tiendasRepositorio.save(tienda);

    return this.buscarPorId(id_tienda);
  }

  async desactivar(id_tienda: number): Promise<{ mensaje: string }> {
    const tienda = await this.buscarPorId(id_tienda);

    tienda.activo = 0;

    await this.tiendasRepositorio.save(tienda);

    return {
      mensaje: `Tienda "${tienda.nombre_tienda}" desactivada correctamente.`,
    };
  }

  async activar(id_tienda: number): Promise<{ mensaje: string }> {
    const tienda = await this.buscarPorId(id_tienda);

    tienda.activo = 1;

    await this.tiendasRepositorio.save(tienda);

    return {
      mensaje: `Tienda "${tienda.nombre_tienda}" activada correctamente.`,
    };
  }
}