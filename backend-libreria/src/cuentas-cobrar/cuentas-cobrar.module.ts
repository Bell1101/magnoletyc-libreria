import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CuentasCobrarController } from './cuentas-cobrar.controller';
import { CuentasCobrarService } from './cuentas-cobrar.service';
import { CuentaCobrar } from './entidades/cuenta-cobrar.entity';
import { Venta } from '../ventas/entidades/venta.entity';
import { Cliente } from '../clientes/entidades/cliente.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CuentaCobrar,
      Venta,
      Cliente,
    ]),
  ],
  controllers: [CuentasCobrarController],
  providers: [CuentasCobrarService],
  exports: [CuentasCobrarService],
})
export class CuentasCobrarModule {}