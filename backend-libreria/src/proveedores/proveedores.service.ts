import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

import { Proveedor } from './entidades/proveedor.entity';
import { CrearProveedorDto } from './dto/crear-proveedor.dto';
import { ActualizarProveedorDto } from './dto/actualizar-proveedor.dto';

@Injectable()
export class ProveedoresService {
  constructor(
    @InjectRepository(Proveedor)
    private readonly proveedoresRepositorio: Repository<Proveedor>,
  ) {}

  async listar(): Promise<Proveedor[]> {
    return this.proveedoresRepositorio.find({
      order: {
        id_proveedor: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<Proveedor[]> {
    return this.proveedoresRepositorio.find({
      where: {
        activo: 1,
      },
      order: {
        id_proveedor: 'DESC',
      },
    });
  }

  async buscarPorId(id_proveedor: number): Promise<Proveedor> {
    const proveedor = await this.proveedoresRepositorio.findOne({
      where: {
        id_proveedor: id_proveedor,
      },
    });

    if (!proveedor) {
      throw new NotFoundException(
        `Proveedor con ID ${id_proveedor} no encontrado.`,
      );
    }

    return proveedor;
  }

  async buscarPorNombre(nombre: string): Promise<Proveedor[]> {
    return this.proveedoresRepositorio.find({
      where: {
        nombre: Like(`%${nombre}%`),
        activo: 1,
      },
      order: {
        id_proveedor: 'DESC',
      },
    });
  }

  async crear(datos: CrearProveedorDto): Promise<Proveedor> {
    const nuevoProveedor = this.proveedoresRepositorio.create({
      nombre: datos.nombre,
      razon_social: datos.razon_social ?? null,
      nit: datos.nit ?? null,
      celular: datos.celular ?? null,
      correo: datos.correo ?? null,
      direccion: datos.direccion ?? null,
      activo: 1,
    });

    return this.proveedoresRepositorio.save(nuevoProveedor);
  }

  async actualizar(
    id_proveedor: number,
    datos: ActualizarProveedorDto,
  ): Promise<Proveedor> {
    const proveedor = await this.buscarPorId(id_proveedor);

    if (datos.nombre !== undefined) {
      proveedor.nombre = datos.nombre;
    }

    if (datos.razon_social !== undefined) {
      proveedor.razon_social = datos.razon_social;
    }

    if (datos.nit !== undefined) {
      proveedor.nit = datos.nit;
    }

    if (datos.celular !== undefined) {
      proveedor.celular = datos.celular;
    }

    if (datos.correo !== undefined) {
      proveedor.correo = datos.correo;
    }

    if (datos.direccion !== undefined) {
      proveedor.direccion = datos.direccion;
    }

    return this.proveedoresRepositorio.save(proveedor);
  }

  async desactivar(id_proveedor: number): Promise<Proveedor> {
    const proveedor = await this.buscarPorId(id_proveedor);

    proveedor.activo = 0;

    return this.proveedoresRepositorio.save(proveedor);
  }

  async activar(id_proveedor: number): Promise<Proveedor> {
    const proveedor = await this.buscarPorId(id_proveedor);

    proveedor.activo = 1;

    return this.proveedoresRepositorio.save(proveedor);
  }

  async eliminacionLogica(id_proveedor: number): Promise<Proveedor> {
    return this.desactivar(id_proveedor);
  }
}