import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StockSucursalesController } from './stock-sucursales.controller';
import { StockSucursalesService } from './stock-sucursales.service';
import { StockSucursal } from './entidades/stock-sucursal.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { Tienda } from '../tiendas/entidades/tienda.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StockSucursal, Producto, Tienda])],
  controllers: [StockSucursalesController],
  providers: [StockSucursalesService],
  exports: [StockSucursalesService],
})
export class StockSucursalesModule {}