import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Usuario } from './entidades/usuario.entity';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,
  ) {}

  async listar(): Promise<Usuario[]> {
    return this.usuariosRepositorio.find({
      order: {
        id_usuario: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<Usuario[]> {
    return this.usuariosRepositorio.find({
      where: {
        activo: 1,
      },
      order: {
        id_usuario: 'DESC',
      },
    });
  }

  async buscarPorId(id_usuario: number): Promise<Usuario> {
    const usuario = await this.usuariosRepositorio.findOne({
      where: { id_usuario },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id_usuario} no encontrado.`);
    }

    return usuario;
  }

  async crear(datos: CrearUsuarioDto): Promise<Usuario> {
    const usuarioExiste = await this.usuariosRepositorio.findOne({
      where: {
        usuario: datos.usuario,
      },
    });

    if (usuarioExiste) {
      throw new BadRequestException('El nombre de usuario ya existe.');
    }

    const passwordHash = await bcrypt.hash(datos.password, 10);

    const nuevoUsuario = this.usuariosRepositorio.create({
      nombre: datos.nombre,
      usuario: datos.usuario,
      correo: datos.correo ?? null,
      password_hash: passwordHash,
      rol: datos.rol ?? 'vendedor',
      activo: 1,
    });

    return this.usuariosRepositorio.save(nuevoUsuario);
  }

  async actualizar(
    id_usuario: number,
    datos: ActualizarUsuarioDto,
  ): Promise<Usuario> {
    const usuario = await this.buscarPorId(id_usuario);

    if (datos.usuario && datos.usuario !== usuario.usuario) {
      const usuarioExiste = await this.usuariosRepositorio.findOne({
        where: {
          usuario: datos.usuario,
        },
      });

      if (usuarioExiste) {
        throw new BadRequestException('El nombre de usuario ya existe.');
      }
    }

    if (datos.nombre !== undefined) {
      usuario.nombre = datos.nombre;
    }

    if (datos.usuario !== undefined) {
      usuario.usuario = datos.usuario;
    }

    if (datos.correo !== undefined) {
      usuario.correo = datos.correo;
    }

    if (datos.rol !== undefined) {
      usuario.rol = datos.rol;
    }

    if (datos.password !== undefined) {
      usuario.password_hash = await bcrypt.hash(datos.password, 10);
    }

    return this.usuariosRepositorio.save(usuario);
  }

  async desactivar(id_usuario: number): Promise<Usuario> {
    const usuario = await this.buscarPorId(id_usuario);
    usuario.activo = 0;

    return this.usuariosRepositorio.save(usuario);
  }

  async activar(id_usuario: number): Promise<Usuario> {
    const usuario = await this.buscarPorId(id_usuario);
    usuario.activo = 1;

    return this.usuariosRepositorio.save(usuario);
  }

  async eliminacionLogica(id_usuario: number): Promise<Usuario> {
    return this.desactivar(id_usuario);
  }
}
