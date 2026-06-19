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

import { MetodosPagoService } from './metodos-pago.service';
import { CrearMetodoPagoDto } from './dto/crear-metodo-pago.dto';
import { ActualizarMetodoPagoDto } from './dto/actualizar-metodo-pago.dto';

@Controller('metodos-pago')
export class MetodosPagoController {
  constructor(private readonly metodosPagoService: MetodosPagoService) {}

  @Get()
  listar() {
    return this.metodosPagoService.listar();
  }

  @Get('activos')
  listarActivos() {
    return this.metodosPagoService.listarActivos();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.metodosPagoService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearMetodoPagoDto) {
    return this.metodosPagoService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarMetodoPagoDto,
  ) {
    return this.metodosPagoService.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.metodosPagoService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.metodosPagoService.activar(id);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.metodosPagoService.eliminar(id);
  }
}