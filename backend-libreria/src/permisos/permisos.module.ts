import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PermisosController } from './permisos.controller';
import { PermisosService } from './permisos.service';
import { PermisoUsuario } from './entidades/permiso-usuario.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PermisoUsuario, Usuario])],
  controllers: [PermisosController],
  providers: [PermisosService],
  exports: [PermisosService],
})
export class PermisosModule {}
