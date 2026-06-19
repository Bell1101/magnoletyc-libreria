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

import { AjustesInventarioService } from './ajustes-inventario.service';
import { CrearAjusteInventarioDto } from './dto/crear-ajuste-inventario.dto';
import { ActualizarAjusteInventarioDto } from './dto/actualizar-ajuste-inventario.dto';

@Controller('ajustes-inventario')
export class AjustesInventarioController {
  constructor(
    private readonly ajustesInventarioService: AjustesInventarioService,
  ) {}

  @Get()
  listar() {
    return this.ajustesInventarioService.listar();
  }

  @Get('producto/:id_producto')
  listarPorProducto(
    @Param('id_producto', ParseIntPipe) id_producto: number,
  ) {
    return this.ajustesInventarioService.listarPorProducto(id_producto);
  }

  @Get('stock/:id_stock')
  listarPorStock(@Param('id_stock', ParseIntPipe) id_stock: number) {
    return this.ajustesInventarioService.listarPorStock(id_stock);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.ajustesInventarioService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearAjusteInventarioDto) {
    return this.ajustesInventarioService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarAjusteInventarioDto,
  ) {
    return this.ajustesInventarioService.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.ajustesInventarioService.eliminar(id);
  }
}