import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ArqueosCajaController } from './arqueos-caja.controller';
import { ArqueosCajaService } from './arqueos-caja.service';
import { ArqueoCaja } from './entidades/arqueo-caja.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Venta } from '../ventas/entidades/venta.entity';
import { Compra } from '../compras/entidades/compra.entity';
import { Gasto } from '../gastos/entidades/gasto.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ArqueoCaja,
      Usuario,
      Venta,
      Compra,
      Gasto,
    ]),
  ],
  controllers: [ArqueosCajaController],
  providers: [ArqueosCajaService],
  exports: [ArqueosCajaService],
})
export class ArqueosCajaModule {}