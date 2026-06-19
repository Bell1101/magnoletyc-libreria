import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CuentaPagar } from './entidades/cuenta-pagar.entity';
import { Compra } from '../compras/entidades/compra.entity';
import { Proveedor } from '../proveedores/entidades/proveedor.entity';
import { CrearCuentaPagarDto } from './dto/crear-cuenta-pagar.dto';
import { ActualizarCuentaPagarDto } from './dto/actualizar-cuenta-pagar.dto';

@Injectable()
export class CuentasPagarService {
  constructor(
    @InjectRepository(CuentaPagar)
    private readonly cuentasPagarRepositorio: Repository<CuentaPagar>,

    @InjectRepository(Compra)
    private readonly comprasRepositorio: Repository<Compra>,

    @InjectRepository(Proveedor)
    private readonly proveedoresRepositorio: Repository<Proveedor>,
  ) {}

  async listar(): Promise<CuentaPagar[]> {
    return this.cuentasPagarRepositorio.find({
      relations: {
        compra: true,
        proveedor: true,
      },
      order: {
        id_cuenta_pagar: 'DESC',
      },
    });
  }

  async listarActivas(): Promise<CuentaPagar[]> {
    return this.cuentasPagarRepositorio.find({
      where: {
        activo: 1,
      },
      relations: {
        compra: true,
        proveedor: true,
      },
      order: {
        id_cuenta_pagar: 'DESC',
      },
    });
  }

  async listarPorProveedor(id_proveedor: number): Promise<CuentaPagar[]> {
    return this.cuentasPagarRepositorio.find({
      where: {
        id_proveedor,
      },
      relations: {
        compra: true,
        proveedor: true,
      },
      order: {
        id_cuenta_pagar: 'DESC',
      },
    });
  }

  async buscarPorId(id_cuenta_pagar: number): Promise<CuentaPagar> {
    const cuenta = await this.cuentasPagarRepositorio.findOne({
      where: {
        id_cuenta_pagar,
      },
      relations: {
        compra: true,
        proveedor: true,
      },
    });

    if (!cuenta) {
      throw new NotFoundException(
        `Cuenta por pagar con ID ${id_cuenta_pagar} no encontrada.`,
      );
    }

    return cuenta;
  }

  async crear(datos: CrearCuentaPagarDto): Promise<CuentaPagar> {
    const compra = await this.comprasRepositorio.findOne({
      where: {
        id_compra: datos.id_compra,
        activo: 1,
      },
      relations: {
        proveedor: true,
      },
    });

    if (!compra) {
      throw new NotFoundException(
        `Compra activa con ID ${datos.id_compra} no encontrada.`,
      );
    }

    if (compra.proveedor_por_pagar !== 1) {
      throw new BadRequestException(
        'Esta compra no está marcada como proveedor por pagar.',
      );
    }

    if (Number(compra.id_proveedor) !== Number(datos.id_proveedor)) {
      throw new BadRequestException(
        'El proveedor enviado no coincide con el proveedor de la compra.',
      );
    }

    const proveedor = await this.proveedoresRepositorio.findOne({
      where: {
        id_proveedor: datos.id_proveedor,
        activo: 1,
      },
    });

    if (!proveedor) {
      throw new NotFoundException(
        `Proveedor activo con ID ${datos.id_proveedor} no encontrado.`,
      );
    }

    const cuentaExistente = await this.cuentasPagarRepositorio.findOne({
      where: {
        id_compra: datos.id_compra,
        activo: 1,
      },
    });

    if (cuentaExistente) {
      throw new BadRequestException(
        `La compra con ID ${datos.id_compra} ya tiene una cuenta por pagar activa.`,
      );
    }

    const montoTotal =
      datos.monto_total !== undefined
        ? Number(datos.monto_total)
        : Number(compra.total);

    const saldo =
      datos.saldo !== undefined
        ? Number(datos.saldo)
        : montoTotal;

    const nuevaCuenta = this.cuentasPagarRepositorio.create({
      id_compra: datos.id_compra,
      id_proveedor: datos.id_proveedor,
      monto_total: montoTotal,
      saldo,
      fecha_de_pago: null,
      activo: 1,
    });

    const cuentaGuardada = await this.cuentasPagarRepositorio.save(nuevaCuenta);

    return this.buscarPorId(cuentaGuardada.id_cuenta_pagar);
  }

  async actualizar(
    id_cuenta_pagar: number,
    datos: ActualizarCuentaPagarDto,
  ): Promise<CuentaPagar> {
    const cuenta = await this.buscarPorId(id_cuenta_pagar);

    if (datos.monto_total !== undefined) {
      cuenta.monto_total = Number(datos.monto_total);
    }

    if (datos.saldo !== undefined) {
      cuenta.saldo = Number(datos.saldo);

      if (Number(datos.saldo) === 0) {
        cuenta.activo = 0;
        cuenta.fecha_de_pago = new Date();
      }
    }

    if (datos.fecha_de_pago !== undefined) {
      cuenta.fecha_de_pago = new Date(datos.fecha_de_pago);
    }

    await this.cuentasPagarRepositorio.save(cuenta);

    return this.buscarPorId(id_cuenta_pagar);
  }

  async desactivar(id_cuenta_pagar: number): Promise<{ mensaje: string }> {
    const cuenta = await this.buscarPorId(id_cuenta_pagar);

    cuenta.activo = 0;
    cuenta.saldo = 0;
    cuenta.fecha_de_pago = new Date();

    await this.cuentasPagarRepositorio.save(cuenta);

    return {
      mensaje: `Cuenta por pagar con ID ${id_cuenta_pagar} desactivada correctamente.`,
    };
  }

  async activar(id_cuenta_pagar: number): Promise<{ mensaje: string }> {
    const cuenta = await this.buscarPorId(id_cuenta_pagar);

    cuenta.activo = 1;

    await this.cuentasPagarRepositorio.save(cuenta);

    return {
      mensaje: `Cuenta por pagar con ID ${id_cuenta_pagar} activada correctamente.`,
    };
  }

  async eliminar(id_cuenta_pagar: number): Promise<{ mensaje: string }> {
    const cuenta = await this.buscarPorId(id_cuenta_pagar);

    await this.cuentasPagarRepositorio.remove(cuenta);

    return {
      mensaje: `Cuenta por pagar con ID ${id_cuenta_pagar} eliminada correctamente.`,
    };
  }
}