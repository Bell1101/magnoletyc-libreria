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

import { ComprasService } from './compras.service';
import { CrearCompraDto } from './dto/crear-compra.dto';
import { ActualizarCompraDto } from './dto/actualizar-compra.dto';

@Controller('compras')
export class ComprasController {
  constructor(private readonly comprasService: ComprasService) {}

  @Get()
  listar() {
    return this.comprasService.listar();
  }

  @Get('activas')
  listarActivas() {
    return this.comprasService.listarActivas();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.comprasService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearCompraDto) {
    return this.comprasService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarCompraDto,
  ) {
    return this.comprasService.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.comprasService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.comprasService.activar(id);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.comprasService.eliminar(id);
  }
}