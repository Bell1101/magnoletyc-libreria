import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MovimientosInventarioController } from './movimientos-inventario.controller';
import { MovimientosInventarioService } from './movimientos-inventario.service';
import { MovimientoInventario } from './entidades/movimiento-inventario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MovimientoInventario,
      Producto,
      StockSucursal,
      Usuario,
    ]),
  ],
  controllers: [MovimientosInventarioController],
  providers: [MovimientosInventarioService],
  exports: [MovimientosInventarioService],
})
export class MovimientosInventarioModule {}