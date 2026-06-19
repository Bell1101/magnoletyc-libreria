import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { VentasController } from './ventas.controller';
import { VentasService } from './ventas.service';
import { Venta } from './entidades/venta.entity';
import { DetalleVenta } from './entidades/detalle-venta.entity';
import { Cliente } from '../clientes/entidades/cliente.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { MetodoPago } from '../metodos-pago/entidades/metodo-pago.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { MovimientoInventario } from '../movimientos-inventario/entidades/movimiento-inventario.entity';
import { CuentaCobrar } from '../cuentas-cobrar/entidades/cuenta-cobrar.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Venta,
      DetalleVenta,
      Cliente,
      Usuario,
      Producto,
      MetodoPago,
      StockSucursal,
      MovimientoInventario,
      CuentaCobrar,
    ]),
  ],
  controllers: [VentasController],
  providers: [VentasService],
  exports: [VentasService],
})
export class VentasModule {}