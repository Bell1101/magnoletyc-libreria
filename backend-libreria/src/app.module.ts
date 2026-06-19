import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { PermisosModule } from './permisos/permisos.module';
import { ClientesModule } from './clientes/clientes.module';
import { UnidadesModule } from './unidades/unidades.module';
import { ProductosModule } from './productos/productos.module';
import { ProveedoresModule } from './proveedores/proveedores.module';
import { ComprasModule } from './compras/compras.module';
import { VentasModule } from './ventas/ventas.module';
import { CotizacionesModule } from './cotizaciones/cotizaciones.module';
import { MetodosPagoModule } from './metodos-pago/metodos-pago.module';
import { StockSucursalesModule } from './stock-sucursales/stock-sucursales.module';
import { MovimientosInventarioModule } from './movimientos-inventario/movimientos-inventario.module';
import { AjustesInventarioModule } from './ajustes-inventario/ajustes-inventario.module';
import { CuentasCobrarModule } from './cuentas-cobrar/cuentas-cobrar.module';
import { CuentasPagarModule } from './cuentas-pagar/cuentas-pagar.module';
import { SesionesModule } from './sesiones/sesiones.module';
import { ArqueosCajaModule } from './arqueos-caja/arqueos-caja.module';
import { AuthModule } from './auth/auth.module';
import { GastosModule } from './gastos/gastos.module';
import { HistorialPreciosModule } from './historial-precios/historial-precios.module';
import { CategoriasModule } from './categorias/categorias.module';
import { TiendasModule } from './tiendas/tiendas.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'magnoletyc_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsuariosModule,
    PermisosModule,
    ClientesModule,
    UnidadesModule,
    ProductosModule,
    ProveedoresModule,
    ComprasModule,
    VentasModule,
    CotizacionesModule,
    MetodosPagoModule,
    StockSucursalesModule,
    MovimientosInventarioModule,
    AjustesInventarioModule,
    CuentasCobrarModule,
    CuentasPagarModule,
    SesionesModule,
    ArqueosCajaModule,
    AuthModule,
    GastosModule,
    HistorialPreciosModule,
    CategoriasModule,
    TiendasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}