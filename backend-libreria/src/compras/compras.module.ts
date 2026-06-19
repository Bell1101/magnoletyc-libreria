import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ComprasController } from './compras.controller';
import { ComprasService } from './compras.service';
import { Compra } from './entidades/compra.entity';
import { DetalleCompra } from './entidades/detalle-compra.entity';
import { Proveedor } from '../proveedores/entidades/proveedor.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Producto } from '../productos/entidades/producto.entity';
import { MetodoPago } from '../metodos-pago/entidades/metodo-pago.entity';
import { StockSucursal } from '../stock-sucursales/entidades/stock-sucursal.entity';
import { MovimientoInventario } from '../movimientos-inventario/entidades/movimiento-inventario.entity';
import { CuentaPagar } from '../cuentas-pagar/entidades/cuenta-pagar.entity';
import { Tienda } from '../tiendas/entidades/tienda.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Compra,
      DetalleCompra,
      Proveedor,
      Usuario,
      Producto,
      MetodoPago,
      StockSucursal,
      MovimientoInventario,
      CuentaPagar,
      Tienda,
    ]),
  ],
  controllers: [ComprasController],
  providers: [ComprasService],
  exports: [ComprasService],
})
export class ComprasModule {}