import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CuentaCobrar } from './entidades/cuenta-cobrar.entity';
import { Venta } from '../ventas/entidades/venta.entity';
import { Cliente } from '../clientes/entidades/cliente.entity';
import { CrearCuentaCobrarDto } from './dto/crear-cuenta-cobrar.dto';
import { ActualizarCuentaCobrarDto } from './dto/actualizar-cuenta-cobrar.dto';

@Injectable()
export class CuentasCobrarService {
  constructor(
    @InjectRepository(CuentaCobrar)
    private readonly cuentasCobrarRepositorio: Repository<CuentaCobrar>,

    @InjectRepository(Venta)
    private readonly ventasRepositorio: Repository<Venta>,

    @InjectRepository(Cliente)
    private readonly clientesRepositorio: Repository<Cliente>,
  ) {}

  async listar(): Promise<CuentaCobrar[]> {
    return this.cuentasCobrarRepositorio.find({
      relations: {
        venta: true,
        cliente: true,
      },
      order: {
        id_cuenta_cobrar: 'DESC',
      },
    });
  }

  async listarActivas(): Promise<CuentaCobrar[]> {
    return this.cuentasCobrarRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        venta: true,
        cliente: true,
      },
      order: {
        id_cuenta_cobrar: 'DESC',
      },
    });
  }

  async listarPorCliente(id_cliente: number): Promise<CuentaCobrar[]> {
    return this.cuentasCobrarRepositorio.find({
      where: {
        id_cliente,
      },
      relations: {
        venta: true,
        cliente: true,
      },
      order: {
        id_cuenta_cobrar: 'DESC',
      },
    });
  }

  async buscarPorId(id_cuenta_cobrar: number): Promise<CuentaCobrar> {
    const cuenta = await this.cuentasCobrarRepositorio.findOne({
      where: {
        id_cuenta_cobrar,
      },
      relations: {
        venta: true,
        cliente: true,
      },
    });

    if (!cuenta) {
      throw new NotFoundException(
        `Cuenta por cobrar con ID ${id_cuenta_cobrar} no encontrada.`,
      );
    }

    return cuenta;
  }

  async crear(datos: CrearCuentaCobrarDto): Promise<CuentaCobrar> {
    const venta = await this.ventasRepositorio.findOne({
      where: {
        id_venta: datos.id_venta,
        activo: 1,
      },
      relations: {
        cliente: true,
      },
    });

    if (!venta) {
      throw new NotFoundException(
        `Venta activa con ID ${datos.id_venta} no encontrada.`,
      );
    }

    if (venta.cliente_por_pagar !== 1) {
      throw new BadRequestException(
        'Esta venta no está marcada como cliente por pagar.',
      );
    }

    if (venta.id_cliente === null) {
      throw new BadRequestException(
        'No se puede crear una cuenta por cobrar sin cliente.',
      );
    }

    if (Number(venta.id_cliente) !== Number(datos.id_cliente)) {
      throw new BadRequestException(
        'El cliente enviado no coincide con el cliente de la venta.',
      );
    }

    const cliente = await this.clientesRepositorio.findOne({
      where: {
        id_cliente: datos.id_cliente,
        activo: 1,
      },
    });

    if (!cliente) {
      throw new NotFoundException(
        `Cliente activo con ID ${datos.id_cliente} no encontrado.`,
      );
    }

    const cuentaExistente = await this.cuentasCobrarRepositorio.findOne({
      where: {
        id_venta: datos.id_venta,
        activo: 1,
      },
    });

    if (cuentaExistente) {
      throw new BadRequestException(
        `La venta con ID ${datos.id_venta} ya tiene una cuenta por cobrar activa.`,
      );
    }

    const montoTotal =
      datos.monto_total !== undefined
        ? Number(datos.monto_total)
        : Number(venta.total);

    const nuevaCuenta = this.cuentasCobrarRepositorio.create({
      id_venta: datos.id_venta,
      id_cliente: datos.id_cliente,
      monto_total: montoTotal,
      activo: 1,
    });

    const cuentaGuardada = await this.cuentasCobrarRepositorio.save(nuevaCuenta);

    return this.buscarPorId(cuentaGuardada.id_cuenta_cobrar);
  }

  async actualizar(
    id_cuenta_cobrar: number,
    datos: ActualizarCuentaCobrarDto,
  ): Promise<CuentaCobrar> {
    const cuenta = await this.buscarPorId(id_cuenta_cobrar);

    if (datos.monto_total !== undefined) {
      cuenta.monto_total = Number(datos.monto_total);
    }

    await this.cuentasCobrarRepositorio.save(cuenta);

    return this.buscarPorId(id_cuenta_cobrar);
  }

  async desactivar(id_cuenta_cobrar: number): Promise<{ mensaje: string }> {
    const cuenta = await this.buscarPorId(id_cuenta_cobrar);

    cuenta.activo = 0;

    await this.cuentasCobrarRepositorio.save(cuenta);

    return {
      mensaje: `Cuenta por cobrar con ID ${id_cuenta_cobrar} desactivada correctamente.`,
    };
  }

  async activar(id_cuenta_cobrar: number): Promise<{ mensaje: string }> {
    const cuenta = await this.buscarPorId(id_cuenta_cobrar);

    cuenta.activo = 1;

    await this.cuentasCobrarRepositorio.save(cuenta);

    return {
      mensaje: `Cuenta por cobrar con ID ${id_cuenta_cobrar} activada correctamente.`,
    };
  }

  async eliminar(id_cuenta_cobrar: number): Promise<{ mensaje: string }> {
    const cuenta = await this.buscarPorId(id_cuenta_cobrar);

    await this.cuentasCobrarRepositorio.remove(cuenta);

    return {
      mensaje: `Cuenta por cobrar con ID ${id_cuenta_cobrar} eliminada correctamente.`,
    };
  }
}