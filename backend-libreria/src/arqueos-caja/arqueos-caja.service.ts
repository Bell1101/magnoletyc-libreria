import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';

import { ArqueoCaja } from './entidades/arqueo-caja.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Venta } from '../ventas/entidades/venta.entity';
import { Compra } from '../compras/entidades/compra.entity';
import { Gasto } from '../gastos/entidades/gasto.entity';
import { CrearArqueoCajaDto } from './dto/crear-arqueo-caja.dto';
import { CerrarArqueoCajaDto } from './dto/cerrar-arqueo-caja.dto';
import { ActualizarArqueoCajaDto } from './dto/actualizar-arqueo-caja.dto';

@Injectable()
export class ArqueosCajaService {
  constructor(
    @InjectRepository(ArqueoCaja)
    private readonly arqueosRepositorio: Repository<ArqueoCaja>,

    @InjectRepository(Usuario)
    private readonly usuariosRepositorio: Repository<Usuario>,

    @InjectRepository(Venta)
    private readonly ventasRepositorio: Repository<Venta>,

    @InjectRepository(Compra)
    private readonly comprasRepositorio: Repository<Compra>,

    @InjectRepository(Gasto)
    private readonly gastosRepositorio: Repository<Gasto>,
  ) {}

  async listar(): Promise<ArqueoCaja[]> {
    return this.arqueosRepositorio.find({
      relations: {
        usuario: true,
      },
      order: {
        id_arqueo: 'DESC',
      },
    });
  }

  async listarActivos(): Promise<ArqueoCaja[]> {
    return this.arqueosRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        usuario: true,
      },
      order: {
        id_arqueo: 'DESC',
      },
    });
  }

  async listarCerrados(): Promise<ArqueoCaja[]> {
    return this.arqueosRepositorio.find({
      where: {
        activo: 0,
      },
      relations: {
        usuario: true,
      },
      order: {
        id_arqueo: 'DESC',
      },
    });
  }

  async buscarPorId(id_arqueo: number): Promise<ArqueoCaja> {
    const arqueo = await this.arqueosRepositorio.findOne({
      where: {
        id_arqueo,
      },
      relations: {
        usuario: true,
      },
    });

    if (!arqueo) {
      throw new NotFoundException(
        `Arqueo de caja con ID ${id_arqueo} no encontrado.`,
      );
    }

    return arqueo;
  }

  async abrirCaja(datos: CrearArqueoCajaDto): Promise<ArqueoCaja> {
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

    const cajaAbierta = await this.arqueosRepositorio.findOne({
      where: {
        id_usuario: datos.id_usuario,
        activo: 1,
      },
    });

    if (cajaAbierta) {
      throw new BadRequestException(
        `El usuario con ID ${datos.id_usuario} ya tiene una caja abierta.`,
      );
    }

    const nuevoArqueo = this.arqueosRepositorio.create({
      id_usuario: datos.id_usuario,
      fecha_apertura: new Date(),
      fecha_cierre: null,
      monto_inicial: Number(datos.monto_inicial),
      total_ventas: 0,
      total_compras: 0,
      total_gastos: 0,
      monto_final: 0,
      diferencia: 0,
      observacion: datos.observacion?.trim() ?? null,
      activo: 1,
    });

    const arqueoGuardado = await this.arqueosRepositorio.save(nuevoArqueo);

    return this.buscarPorId(arqueoGuardado.id_arqueo);
  }

  async cerrarCaja(
    id_arqueo: number,
    datos: CerrarArqueoCajaDto,
  ): Promise<ArqueoCaja> {
    const arqueo = await this.buscarPorId(id_arqueo);

    if (arqueo.activo === 0) {
      throw new BadRequestException(
        `El arqueo con ID ${id_arqueo} ya está cerrado.`,
      );
    }

    const fechaCierre = new Date();

    const ventas = await this.ventasRepositorio.find({
      where: {
        activo: 1,
        cliente_por_pagar: 0,
        fecha_pago: Between(arqueo.fecha_apertura, fechaCierre),
      },
    });

    const compras = await this.comprasRepositorio.find({
      where: {
        activo: 1,
        proveedor_por_pagar: 0,
        fecha_pago: Between(arqueo.fecha_apertura, fechaCierre),
      },
    });

    const gastos = await this.gastosRepositorio.find({
      where: {
        activo: 1,
        fecha: Between(arqueo.fecha_apertura, fechaCierre),
      },
    });

    const totalVentas = ventas.reduce((suma, venta) => {
      return suma + Number(venta.total);
    }, 0);

    const totalCompras = compras.reduce((suma, compra) => {
      return suma + Number(compra.total);
    }, 0);

    const totalGastos = gastos.reduce((suma, gasto) => {
      return suma + Number(gasto.monto);
    }, 0);

    const montoInicial = Number(arqueo.monto_inicial);
    const montoFinal = Number(datos.monto_final);

    const montoEsperado =
      montoInicial + totalVentas - totalCompras - totalGastos;

    const diferencia = montoFinal - montoEsperado;

    arqueo.fecha_cierre = fechaCierre;
    arqueo.total_ventas = totalVentas;
    arqueo.total_compras = totalCompras;
    arqueo.total_gastos = totalGastos;
    arqueo.monto_final = montoFinal;
    arqueo.diferencia = diferencia;
    arqueo.observacion = datos.observacion?.trim() ?? arqueo.observacion;
    arqueo.activo = 0;

    await this.arqueosRepositorio.save(arqueo);

    return this.buscarPorId(id_arqueo);
  }

  async actualizar(
    id_arqueo: number,
    datos: ActualizarArqueoCajaDto,
  ): Promise<ArqueoCaja> {
    const arqueo = await this.buscarPorId(id_arqueo);

    if (datos.observacion !== undefined) {
      arqueo.observacion = datos.observacion.trim();
    }

    await this.arqueosRepositorio.save(arqueo);

    return this.buscarPorId(id_arqueo);
  }

  async eliminar(id_arqueo: number): Promise<{ mensaje: string }> {
    const arqueo = await this.buscarPorId(id_arqueo);

    await this.arqueosRepositorio.remove(arqueo);

    return {
      mensaje: `Arqueo de caja con ID ${id_arqueo} eliminado correctamente.`,
    };
  }
}