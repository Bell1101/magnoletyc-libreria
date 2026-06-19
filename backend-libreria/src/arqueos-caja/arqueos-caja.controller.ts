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

import { ArqueosCajaService } from './arqueos-caja.service';
import { CrearArqueoCajaDto } from './dto/crear-arqueo-caja.dto';
import { CerrarArqueoCajaDto } from './dto/cerrar-arqueo-caja.dto';
import { ActualizarArqueoCajaDto } from './dto/actualizar-arqueo-caja.dto';

@Controller('arqueos-caja')
export class ArqueosCajaController {
  constructor(private readonly arqueosCajaService: ArqueosCajaService) {}

  @Get()
  listar() {
    return this.arqueosCajaService.listar();
  }

  @Get('activos')
  listarActivos() {
    return this.arqueosCajaService.listarActivos();
  }

  @Get('cerrados')
  listarCerrados() {
    return this.arqueosCajaService.listarCerrados();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.arqueosCajaService.buscarPorId(id);
  }

  @Post('abrir')
  abrirCaja(@Body() datos: CrearArqueoCajaDto) {
    return this.arqueosCajaService.abrirCaja(datos);
  }

  @Patch(':id/cerrar')
  cerrarCaja(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: CerrarArqueoCajaDto,
  ) {
    return this.arqueosCajaService.cerrarCaja(id, datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarArqueoCajaDto,
  ) {
    return this.arqueosCajaService.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.arqueosCajaService.eliminar(id);
  }
}