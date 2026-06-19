import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SesionesController } from './sesiones.controller';
import { SesionesService } from './sesiones.service';
import { Sesion } from './entidades/sesion.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Sesion,
      Usuario,
    ]),
  ],
  controllers: [SesionesController],
  providers: [SesionesService],
  exports: [SesionesService],
})
export class SesionesModule {}