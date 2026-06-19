import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Sesion } from './entidades/sesion.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { CrearSesionDto } from './dto/crear-sesion.dto';
import { ActualizarSesionDto } from './dto/actualizar-sesion.dto';

@Injectable()
export class SesionesService {
  constructor(
    @InjectRepository(Sesion)
    private readonly sesionesRepositorio: Repository<Sesion>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,
  ) {}

  async listar(): Promise<Sesion[]> {
    return this.sesionesRepositorio.find({
      relations: {
        usuario: true,
      },
      order: {
        id_sesion: 'DESC',
      },
    });
  }

  async listarActivas(): Promise<Sesion[]> {
    return this.sesionesRepositorio.find({
      where: {
        activa: 1,
      },
      relations: {
        usuario: true,
      },
      order: {
        id_sesion: 'DESC',
      },
    });
  }

  async listarPorUsuario(id_usuario: number): Promise<Sesion[]> {
    return this.sesionesRepositorio.find({
      where: {
        id_usuario,
      },
      relations: {
        usuario: true,
      },
      order: {
        id_sesion: 'DESC',
      },
    });
  }

  async buscarPorId(id_sesion: number): Promise<Sesion> {
    const sesion = await this.sesionesRepositorio.findOne({
      where: {
        id_sesion,
      },
      relations: {
        usuario: true,
      },
    });

    if (!sesion) {
      throw new NotFoundException(
        `Sesión con ID ${id_sesion} no encontrada.`,
      );
    }

    return sesion;
  }

  async crear(datos: CrearSesionDto): Promise<Sesion> {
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

    const nuevaSesion = this.sesionesRepositorio.create({
      id_usuario: datos.id_usuario,
      equipo: datos.equipo?.trim() ?? null,
      fecha_inicio: new Date(),
      fecha_cierre: null,
      activa: 1,
    });

    const sesionGuardada = await this.sesionesRepositorio.save(nuevaSesion);

    return this.buscarPorId(sesionGuardada.id_sesion);
  }

  async actualizar(
    id_sesion: number,
    datos: ActualizarSesionDto,
  ): Promise<Sesion> {
    const sesion = await this.buscarPorId(id_sesion);

    if (datos.equipo !== undefined) {
      sesion.equipo = datos.equipo.trim();
    }

    await this.sesionesRepositorio.save(sesion);

    return this.buscarPorId(id_sesion);
  }

  async cerrarSesion(id_sesion: number): Promise<Sesion> {
    const sesion = await this.buscarPorId(id_sesion);

    if (sesion.activa === 0) {
      throw new BadRequestException(
        `La sesión con ID ${id_sesion} ya está cerrada.`,
      );
    }

    sesion.activa = 0;
    sesion.fecha_cierre = new Date();

    await this.sesionesRepositorio.save(sesion);

    return this.buscarPorId(id_sesion);
  }

  async activar(id_sesion: number): Promise<Sesion> {
    const sesion = await this.buscarPorId(id_sesion);

    sesion.activa = 1;
    sesion.fecha_cierre = null;

    await this.sesionesRepositorio.save(sesion);

    return this.buscarPorId(id_sesion);
  }

  async eliminar(id_sesion: number): Promise<{ mensaje: string }> {
    const sesion = await this.buscarPorId(id_sesion);

    await this.sesionesRepositorio.remove(sesion);

    return {
      mensaje: `Sesión con ID ${id_sesion} eliminada correctamente.`,
    };
  }
}