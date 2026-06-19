import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Categoria } from './entidades/categoria.entity';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriasRepositorio: Repository<Categoria>,
  ) {}

  async listar(): Promise<Categoria[]> {
    return this.categoriasRepositorio.find({
      order: {
        id_categoria: 'DESC',
      },
    });
  }

  async listarActivas(): Promise<Categoria[]> {
    return this.categoriasRepositorio.find({
      where: {
        activo: 1,
      },
      order: {
        nombre_categoria: 'ASC',
      },
    });
  }

  async buscarPorId(id_categoria: number): Promise<Categoria> {
    const categoria = await this.categoriasRepositorio.findOne({
      where: {
        id_categoria,
      },
    });

    if (!categoria) {
      throw new NotFoundException(
        `Categoría con ID ${id_categoria} no encontrada.`,
      );
    }

    return categoria;
  }

  async crear(datos: CrearCategoriaDto): Promise<Categoria> {
    const nombre = datos.nombre_categoria.trim().toUpperCase();

    const existe = await this.categoriasRepositorio.findOne({
      where: {
        nombre_categoria: nombre,
      },
    });

    if (existe) {
      throw new BadRequestException('Ya existe una categoría con ese nombre.');
    }

    const nuevaCategoria = this.categoriasRepositorio.create({
      nombre_categoria: nombre,
      activo: 1,
    });

    return this.categoriasRepositorio.save(nuevaCategoria);
  }

  async actualizar(
    id_categoria: number,
    datos: ActualizarCategoriaDto,
  ): Promise<Categoria> {
    const categoria = await this.buscarPorId(id_categoria);

    if (datos.nombre_categoria !== undefined) {
      categoria.nombre_categoria = datos.nombre_categoria.trim().toUpperCase();
    }

    await this.categoriasRepositorio.save(categoria);

    return this.buscarPorId(id_categoria);
  }

  async desactivar(id_categoria: number): Promise<{ mensaje: string }> {
    const categoria = await this.buscarPorId(id_categoria);

    categoria.activo = 0;

    await this.categoriasRepositorio.save(categoria);

    return {
      mensaje: `Categoría "${categoria.nombre_categoria}" desactivada correctamente.`,
    };
  }

  async activar(id_categoria: number): Promise<{ mensaje: string }> {
    const categoria = await this.buscarPorId(id_categoria);

    categoria.activo = 1;

    await this.categoriasRepositorio.save(categoria);

    return {
      mensaje: `Categoría "${categoria.nombre_categoria}" activada correctamente.`,
    };
  }
}