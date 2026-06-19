import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TiendasService } from './tiendas.service';
import { TiendasController } from './tiendas.controller';
import { Tienda } from './entidades/tienda.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tienda])],
  controllers: [TiendasController],
  providers: [TiendasService],
  exports: [TiendasService],
})
export class TiendasModule {}