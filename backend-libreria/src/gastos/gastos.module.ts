import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { GastosController } from './gastos.controller';
import { GastosService } from './gastos.service';
import { Gasto } from './entidades/gasto.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Gasto,
      Usuario,
    ]),
  ],
  controllers: [GastosController],
  providers: [GastosService],
  exports: [GastosService],
})
export class GastosModule {}