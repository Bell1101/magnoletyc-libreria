import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';
import { Producto } from './entidades/producto.entity';
import { Unidad } from '../unidades/entidades/unidad.entity';
import { Categoria } from '../categorias/entidades/categoria.entity';
import { HistorialPreciosModule } from '../historial-precios/historial-precios.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Producto,
      Unidad,
      Categoria,
    ]),
    HistorialPreciosModule,
  ],
  controllers: [ProductosController],
  providers: [ProductosService],
  exports: [ProductosService],
})
export class ProductosModule {}