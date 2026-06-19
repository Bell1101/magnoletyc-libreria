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

import { GastosService } from './gastos.service';
import { CrearGastoDto } from './dto/crear-gasto.dto';
import { ActualizarGastoDto } from './dto/actualizar-gasto.dto';

@Controller('gastos')
export class GastosController {
  constructor(private readonly gastosService: GastosService) {}

  @Get()
  listar() {
    return this.gastosService.listar();
  }

  @Get('activos')
  listarActivos() {
    return this.gastosService.listarActivos();
  }

  @Get('hoy')
  listarHoy() {
    return this.gastosService.listarHoy();
  }

  @Get('semana')
  listarSemana() {
    return this.gastosService.listarSemana();
  }

  @Get('ultimos-15-dias')
  listarUltimos15Dias() {
    return this.gastosService.listarUltimos15Dias();
  }

  @Get('tipo/:tipo_gasto')
  listarPorTipo(@Param('tipo_gasto') tipo_gasto: string) {
    return this.gastosService.listarPorTipo(tipo_gasto);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.gastosService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearGastoDto) {
    return this.gastosService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarGastoDto,
  ) {
    return this.gastosService.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.gastosService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.gastosService.activar(id);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.gastosService.eliminar(id);
  }
}