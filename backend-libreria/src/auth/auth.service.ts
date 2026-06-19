import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Usuario } from '../usuarios/entidades/usuario.entity';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,
  ) {}

  async login(datos: LoginDto) {
    const login = datos.usuario.trim();
    const password = datos.password.trim();

    const usuario = await this.usuariosRepositorio
      .createQueryBuilder('usuario')
      .addSelect('usuario.password_hash')
      .where('(usuario.usuario = :login OR usuario.correo = :login)', {
        login,
      })
      .andWhere('usuario.activo = :activo', {
        activo: 1,
      })
      .getOne();

    if (!usuario) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos.');
    }

    if (!usuario.password_hash) {
      throw new UnauthorizedException('El usuario no tiene contraseña registrada.');
    }

    const passwordValido = await bcrypt.compare(
      password,
      usuario.password_hash,
    );

    if (!passwordValido) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos.');
    }

    const { password_hash, ...usuarioSinPassword } = usuario;

    return {
      mensaje: 'Inicio de sesión correcto',
      usuario: usuarioSinPassword,
    };
  }
}