import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { SesionesService } from './sesiones.service';
import { CrearSesionDto } from './dto/crear-sesion.dto';
import { ActualizarSesionDto } from './dto/actualizar-sesion.dto';

@Controller('sesiones')
export class SesionesController {
  constructor(private readonly sesionesService: SesionesService) {}

  @Get()
  listar() {
    return this.sesionesService.listar();
  }

  @Get('activas')
  listarActivas() {
    return this.sesionesService.listarActivas();
  }

  @Get('usuario/:id_usuario')
  listarPorUsuario(@Param('id_usuario', ParseIntPipe) id_usuario: number) {
    return this.sesionesService.listarPorUsuario(id_usuario);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.sesionesService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearSesionDto) {
    return this.sesionesService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarSesionDto,
  ) {
    return this.sesionesService.actualizar(id, datos);
  }

  @Patch(':id/cerrar')
  cerrarSesion(@Param('id', ParseIntPipe) id: number) {
    return this.sesionesService.cerrarSesion(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.sesionesService.activar(id);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.sesionesService.eliminar(id);
  }
}