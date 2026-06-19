import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AjustesInventarioController } from './ajustes-inventario.controller';
import { AjustesInventarioService } from './ajustes-inventario.service';
import { AjusteInventario } from './entidades/ajuste-inventario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { MovimientoInventario } from '../movimientos-inventario/entidades/movimiento-inventario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AjusteInventario,
      Producto,
      StockSucursal,
      Usuario,
      MovimientoInventario,
    ]),
  ],
  controllers: [AjustesInventarioController],
  providers: [AjustesInventarioService],
  exports: [AjustesInventarioService],
})
export class AjustesInventarioModule {}