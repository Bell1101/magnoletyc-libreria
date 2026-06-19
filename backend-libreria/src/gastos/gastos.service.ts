import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, MoreThanOrEqual, Repository } from 'typeorm';

import { Gasto } from './entidades/gasto.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { CrearGastoDto } from './dto/crear-gasto.dto';
import { ActualizarGastoDto } from './dto/actualizar-gasto.dto';

@Injectable()
export class GastosService {
  constructor(
    @InjectRepository(Gasto)
    private readonly gastosRepositorio: Repository<Gasto>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,
  ) {}

  async listar(): Promise<Gasto[]> {
    return this.gastosRepositorio.find({
      relations: {
        usuario: true,
      },
      order: {
        id_gasto: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<Gasto[]> {
    return this.gastosRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        usuario: true,
      },
      order: {
        id_gasto: 'DESC',
      },
    });
  }

  async listarPorTipo(tipo_gasto: string): Promise<Gasto[]> {
    return this.gastosRepositorio.find({
      where: {
        tipo_gasto,
        activo: 1,
      },
      relations: {
        usuario: true,
      },
      order: {
        id_gasto: 'DESC',
      },
    });
  }

  async listarHoy(): Promise<Gasto[]> {
    const inicio = new Date();
    inicio.setHours(0, 0, 0, 0);

    const fin = new Date();
    fin.setHours(23, 59, 59, 999);

    return this.gastosRepositorio.find({
      where: {
        activo: 1,
        fecha: Between(inicio, fin),
      },
      relations: {
        usuario: true,
      },
      order: {
        id_gasto: 'DESC',
      },
    });
  }

  async listarSemana(): Promise<Gasto[]> {
    const inicio = new Date();
    inicio.setDate(inicio.getDate() - 7);
    inicio.setHours(0, 0, 0, 0);

    return this.gastosRepositorio.find({
      where: {
        activo: 1,
        fecha: MoreThanOrEqual(inicio),
      },
      relations: {
        usuario: true,
      },
      order: {
        id_gasto: 'DESC',
      },
    });
  }

  async listarUltimos15Dias(): Promise<Gasto[]> {
    const inicio = new Date();
    inicio.setDate(inicio.getDate() - 15);
    inicio.setHours(0, 0, 0, 0);

    return this.gastosRepositorio.find({
      where: {
        activo: 1,
        fecha: MoreThanOrEqual(inicio),
      },
      relations: {
        usuario: true,
      },
      order: {
        id_gasto: 'DESC',
      },
    });
  }

  async buscarPorId(id_gasto: number): Promise<Gasto> {
    const gasto = await this.gastosRepositorio.findOne({
      where: {
        id_gasto,
      },
      relations: {
        usuario: true,
      },
    });

    if (!gasto) {
      throw new NotFoundException(`Gasto con ID ${id_gasto} no encontrado.`);
    }

    return gasto;
  }

  async crear(datos: CrearGastoDto): Promise<Gasto> {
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

    const nuevoGasto = this.gastosRepositorio.create({
      id_usuario: datos.id_usuario,
      tipo_gasto: datos.tipo_gasto.trim(),
      monto: Number(datos.monto),
      fecha: datos.fecha ? new Date(datos.fecha) : new Date(),
      descripcion: datos.descripcion?.trim() ?? null,
      activo: 1,
    });

    const gastoGuardado = await this.gastosRepositorio.save(nuevoGasto);

    return this.buscarPorId(gastoGuardado.id_gasto);
  }

  async actualizar(
    id_gasto: number,
    datos: ActualizarGastoDto,
  ): Promise<Gasto> {
    const gasto = await this.buscarPorId(id_gasto);

    if (datos.tipo_gasto !== undefined) {
      gasto.tipo_gasto = datos.tipo_gasto.trim();
    }

    if (datos.monto !== undefined) {
      gasto.monto = Number(datos.monto);
    }

    if (datos.fecha !== undefined) {
      gasto.fecha = new Date(datos.fecha);
    }

    if (datos.descripcion !== undefined) {
      gasto.descripcion = datos.descripcion.trim();
    }

    await this.gastosRepositorio.save(gasto);

    return this.buscarPorId(id_gasto);
  }

  async desactivar(id_gasto: number): Promise<{ mensaje: string }> {
    const gasto = await this.buscarPorId(id_gasto);

    gasto.activo = 0;

    await this.gastosRepositorio.save(gasto);

    return {
      mensaje: `Gasto con ID ${id_gasto} desactivado correctamente.`,
    };
  }

  async activar(id_gasto: number): Promise<{ mensaje: string }> {
    const gasto = await this.buscarPorId(id_gasto);

    gasto.activo = 1;

    await this.gastosRepositorio.save(gasto);

    return {
      mensaje: `Gasto con ID ${id_gasto} activado correctamente.`,
    };
  }

  async eliminar(id_gasto: number): Promise<{ mensaje: string }> {
    const gasto = await this.buscarPorId(id_gasto);

    await this.gastosRepositorio.remove(gasto);

    return {
      mensaje: `Gasto con ID ${id_gasto} eliminado correctamente.`,
    };
  }
}