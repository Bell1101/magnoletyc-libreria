import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PermisoUsuario } from './entidades/permiso-usuario.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { CrearPermisoDto } from './dto/crear-permiso.dto';
import { ActualizarPermisoDto } from './dto/actualizar-permiso.dto';

@Injectable()
export class PermisosService {
  constructor(
    @InjectRepository(PermisoUsuario)
    private readonly permisosRepositorio: Repository<PermisoUsuario>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,
  ) {}

  async listar(): Promise<PermisoUsuario[]> {
    return this.permisosRepositorio.find({
      relations: {
        usuario: true,
      },
      order: {
        id_permiso: 'DESC',
      },
    });
  }

  async buscarPorId(id_permiso: number): Promise<PermisoUsuario> {
    const permiso = await this.permisosRepositorio.findOne({
      where: {
        id_permiso: id_permiso,
      },
      relations: {
        usuario: true,
      },
    });

    if (!permiso) {
      throw new NotFoundException(
        `Permiso con ID ${id_permiso} no encontrado.`,
      );
    }

    return permiso;
  }

  async buscarPorUsuario(id_usuario: number): Promise<PermisoUsuario> {
    const permiso = await this.permisosRepositorio.findOne({
      where: {
        id_usuario: id_usuario,
      },
      relations: {
        usuario: true,
      },
    });

    if (!permiso) {
      throw new NotFoundException(
        `No se encontraron permisos para el usuario con ID ${id_usuario}.`,
      );
    }

    return permiso;
  }

  async crear(datos: CrearPermisoDto): Promise<PermisoUsuario> {
    const usuario = await this.usuariosRepositorio.findOne({
      where: {
        id_usuario: datos.id_usuario,
      },
    });

    if (!usuario) {
      throw new NotFoundException(
        `Usuario con ID ${datos.id_usuario} no encontrado.`,
      );
    }

    const permisoExiste = await this.permisosRepositorio.findOne({
      where: {
        id_usuario: datos.id_usuario,
      },
    });

    if (permisoExiste) {
      throw new BadRequestException(
        'Este usuario ya tiene permisos registrados.',
      );
    }

    const nuevoPermiso = this.permisosRepositorio.create({
      id_usuario: datos.id_usuario,
      registro_productos: datos.registro_productos ?? 0,
      clientes: datos.clientes ?? 0,
      proveedores: datos.proveedores ?? 0,
      ventas: datos.ventas ?? 0,
      compras: datos.compras ?? 0,
      inventarios: datos.inventarios ?? 0,
      cotizaciones: datos.cotizaciones ?? 0,
      gastos: datos.gastos ?? 0,
      cuentas_cobrar: datos.cuentas_cobrar ?? 0,
      cuentas_pagar: datos.cuentas_pagar ?? 0,
      arqueo_caja: datos.arqueo_caja ?? 0,
      mas_menos_vendidos: datos.mas_menos_vendidos ?? 0,
      consulta_ingresos: datos.consulta_ingresos ?? 0,
      estado_resultados: datos.estado_resultados ?? 0,
      configuraciones: datos.configuraciones ?? 0,
    });

    return this.permisosRepositorio.save(nuevoPermiso);
  }

  async actualizar(
    id_permiso: number,
    datos: ActualizarPermisoDto,
  ): Promise<PermisoUsuario> {
    const permiso = await this.buscarPorId(id_permiso);

    if (datos.registro_productos !== undefined) {
      permiso.registro_productos = datos.registro_productos;
    }

    if (datos.clientes !== undefined) {
      permiso.clientes = datos.clientes;
    }

    if (datos.proveedores !== undefined) {
      permiso.proveedores = datos.proveedores;
    }

    if (datos.ventas !== undefined) {
      permiso.ventas = datos.ventas;
    }

    if (datos.compras !== undefined) {
      permiso.compras = datos.compras;
    }

    if (datos.inventarios !== undefined) {
      permiso.inventarios = datos.inventarios;
    }

    if (datos.cotizaciones !== undefined) {
      permiso.cotizaciones = datos.cotizaciones;
    }

    if (datos.gastos !== undefined) {
      permiso.gastos = datos.gastos;
    }

    if (datos.cuentas_cobrar !== undefined) {
      permiso.cuentas_cobrar = datos.cuentas_cobrar;
    }

    if (datos.cuentas_pagar !== undefined) {
      permiso.cuentas_pagar = datos.cuentas_pagar;
    }

    if (datos.arqueo_caja !== undefined) {
      permiso.arqueo_caja = datos.arqueo_caja;
    }

    if (datos.mas_menos_vendidos !== undefined) {
      permiso.mas_menos_vendidos = datos.mas_menos_vendidos;
    }

    if (datos.consulta_ingresos !== undefined) {
      permiso.consulta_ingresos = datos.consulta_ingresos;
    }

    if (datos.estado_resultados !== undefined) {
      permiso.estado_resultados = datos.estado_resultados;
    }

    if (datos.configuraciones !== undefined) {
      permiso.configuraciones = datos.configuraciones;
    }

    return this.permisosRepositorio.save(permiso);
  }

  async actualizarPorUsuario(
    id_usuario: number,
    datos: ActualizarPermisoDto,
  ): Promise<PermisoUsuario> {
    const permiso = await this.buscarPorUsuario(id_usuario);

    return this.actualizar(permiso.id_permiso, datos);
  }
}