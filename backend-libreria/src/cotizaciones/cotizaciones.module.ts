import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CotizacionesController } from './cotizaciones.controller';
import { CotizacionesService } from './cotizaciones.service';
import { Cotizacion } from './entidades/cotizacion.entity';
import { DetalleCotizacion } from './entidades/detalle-cotizacion.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Cliente } from '../clientes/entidades/cliente.entity';
import { Producto } from '../productos/entidades/producto.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Cotizacion,
      DetalleCotizacion,
      Usuario,
      Cliente,
      Producto,
    ]),
  ],
  controllers: [CotizacionesController],
  providers: [CotizacionesService],
  exports: [CotizacionesService],
})
export class CotizacionesModule {}
