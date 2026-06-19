import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CuentasPagarController } from './cuentas-pagar.controller';
import { CuentasPagarService } from './cuentas-pagar.service';
import { CuentaPagar } from './entidades/cuenta-pagar.entity';
import { Compra } from '../compras/entidades/compra.entity';
import { Proveedor } from '../proveedores/entidades/proveedor.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CuentaPagar,
      Compra,
      Proveedor,
    ]),
  ],
  controllers: [CuentasPagarController],
  providers: [CuentasPagarService],
  exports: [CuentasPagarService],
})
export class CuentasPagarModule {}