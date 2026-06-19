import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

import { Cliente } from './entidades/cliente.entity';
import { CrearClienteDto } from './dto/crear-cliente.dto';
import { ActualizarClienteDto } from './dto/actualizar-cliente.dto';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepositorio: Repository<Cliente>,
  ) {}

  async listar(): Promise<Cliente[]> {
    return this.clientesRepositorio.find({
      order: {
        id_cliente: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<Cliente[]> {
    return this.clientesRepositorio.find({
      where: {
        activo: 1,
      },
      order: {
        id_cliente: 'DESC',
      },
    });
  }

  async buscarPorId(id_cliente: number): Promise<Cliente> {
    const cliente = await this.clientesRepositorio.findOne({
      where: {
        id_cliente: id_cliente,
      },
    });

    if (!cliente) {
      throw new NotFoundException(
        `Cliente con ID ${id_cliente} no encontrado.`,
      );
    }

    return cliente;
  }

  async buscarPorNombre(nombre: string): Promise<Cliente[]> {
    return this.clientesRepositorio.find({
      where: {
        nombre: Like(`%${nombre}%`),
        activo: 1,
      },
      order: {
        id_cliente: 'DESC',
      },
    });
  }

  async crear(datos: CrearClienteDto): Promise<Cliente> {
    const nuevoCliente = this.clientesRepositorio.create({
      nombre: datos.nombre,
      razon_social: datos.razon_social ?? null,
      nit: datos.nit ?? null,
      celular: datos.celular ?? null,
      direccion: datos.direccion ?? null,
      activo: 1,
    });

    return this.clientesRepositorio.save(nuevoCliente);
  }

  async actualizar(
    id_cliente: number,
    datos: ActualizarClienteDto,
  ): Promise<Cliente> {
    const cliente = await this.buscarPorId(id_cliente);

    if (datos.nombre !== undefined) {
      cliente.nombre = datos.nombre;
    }

    if (datos.razon_social !== undefined) {
      cliente.razon_social = datos.razon_social;
    }

    if (datos.nit !== undefined) {
      cliente.nit = datos.nit;
    }

    if (datos.celular !== undefined) {
      cliente.celular = datos.celular;
    }

    if (datos.direccion !== undefined) {
      cliente.direccion = datos.direccion;
    }

    return this.clientesRepositorio.save(cliente);
  }

  async desactivar(id_cliente: number): Promise<Cliente> {
    const cliente = await this.buscarPorId(id_cliente);

    cliente.activo = 0;

    return this.clientesRepositorio.save(cliente);
  }

  async activar(id_cliente: number): Promise<Cliente> {
    const cliente = await this.buscarPorId(id_cliente);

    cliente.activo = 1;

    return this.clientesRepositorio.save(cliente);
  }

  async eliminacionLogica(id_cliente: number): Promise<Cliente> {
    return this.desactivar(id_cliente);
  }
}
