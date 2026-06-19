import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { HistorialPreciosController } from './historial-precios.controller';
import { HistorialPreciosService } from './historial-precios.service';
import { HistorialPrecio } from './entidades/historial-precio.entity';
import { Producto } from '../productos/entidades/producto.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      HistorialPrecio,
      Producto,
    ]),
  ],
  controllers: [HistorialPreciosController],
  providers: [HistorialPreciosService],
  exports: [HistorialPreciosService],
})
export class HistorialPreciosModule {}