import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

import { Unidad } from './entidades/unidad.entity';
import { CrearUnidadDto } from './dto/crear-unidad.dto';
import { ActualizarUnidadDto } from './dto/actualizar-unidad.dto';

@Injectable()
export class UnidadesService {
  constructor(
    @InjectRepository(Unidad)
    private readonly unidadesRepositorio: Repository<Unidad>,
  ) {}

  async listar(): Promise<Unidad[]> {
    return this.unidadesRepositorio.find({
      order: {
        id_unidad: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<Unidad[]> {
    return this.unidadesRepositorio.find({
      where: {
        activo: 1,
      },
      order: {
        id_unidad: 'DESC',
      },
    });
  }

  async buscarPorId(id_unidad: number): Promise<Unidad> {
    const unidad = await this.unidadesRepositorio.findOne({
      where: {
        id_unidad: id_unidad,
      },
    });

    if (!unidad) {
      throw new NotFoundException(
        `Unidad con ID ${id_unidad} no encontrada.`,
      );
    }

    return unidad;
  }

  async buscarPorNombre(nombre_unidad: string): Promise<Unidad[]> {
    return this.unidadesRepositorio.find({
      where: {
        nombre_unidad: Like(`%${nombre_unidad}%`),
        activo: 1,
      },
      order: {
        id_unidad: 'DESC',
      },
    });
  }

  async crear(datos: CrearUnidadDto): Promise<Unidad> {
    const unidadExiste = await this.unidadesRepositorio.findOne({
      where: {
        nombre_unidad: datos.nombre_unidad,
      },
    });

    if (unidadExiste) {
      throw new BadRequestException('Esta unidad ya existe.');
    }

    const nuevaUnidad = this.unidadesRepositorio.create({
      nombre_unidad: datos.nombre_unidad.toUpperCase(),
      activo: 1,
    });

    return this.unidadesRepositorio.save(nuevaUnidad);
  }

  async actualizar(
    id_unidad: number,
    datos: ActualizarUnidadDto,
  ): Promise<Unidad> {
    const unidad = await this.buscarPorId(id_unidad);

    if (
      datos.nombre_unidad !== undefined &&
      datos.nombre_unidad.toUpperCase() !== unidad.nombre_unidad
    ) {
      const unidadExiste = await this.unidadesRepositorio.findOne({
        where: {
          nombre_unidad: datos.nombre_unidad.toUpperCase(),
        },
      });

      if (unidadExiste) {
        throw new BadRequestException('Esta unidad ya existe.');
      }

      unidad.nombre_unidad = datos.nombre_unidad.toUpperCase();
    }

    return this.unidadesRepositorio.save(unidad);
  }

  async desactivar(id_unidad: number): Promise<Unidad> {
    const unidad = await this.buscarPorId(id_unidad);

    unidad.activo = 0;

    return this.unidadesRepositorio.save(unidad);
  }

  async activar(id_unidad: number): Promise<Unidad> {
    const unidad = await this.buscarPorId(id_unidad);

    unidad.activo = 1;

    return this.unidadesRepositorio.save(unidad);
  }

  async eliminacionLogica(id_unidad: number): Promise<Unidad> {
    return this.desactivar(id_unidad);
  }
}
