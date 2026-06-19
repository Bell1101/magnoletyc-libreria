import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { PermisosService } from './permisos.service';
import { CrearPermisoDto } from './dto/crear-permiso.dto';
import { ActualizarPermisoDto } from './dto/actualizar-permiso.dto';

@Controller('permisos')
export class PermisosController {
  constructor(private readonly permisosService: PermisosService) {}

  @Get()
  listar() {
    return this.permisosService.listar();
  }

  @Get('usuario/:id_usuario')
  buscarPorUsuario(@Param('id_usuario', ParseIntPipe) id_usuario: number) {
    return this.permisosService.buscarPorUsuario(id_usuario);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.permisosService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearPermisoDto) {
    return this.permisosService.crear(datos);
  }

  @Patch('usuario/:id_usuario')
  actualizarPorUsuario(
    @Param('id_usuario', ParseIntPipe) id_usuario: number,
    @Body() datos: ActualizarPermisoDto,
  ) {
    return this.permisosService.actualizarPorUsuario(id_usuario, datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarPermisoDto,
  ) {
    return this.permisosService.actualizar(id, datos);
  }
}
