import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { HistorialPreciosService } from './historial-precios.service';
import { CrearHistorialPrecioDto } from './dto/crear-historial-precio.dto';

@Controller('historial-precios')
export class HistorialPreciosController {
  constructor(
    private readonly historialPreciosService: HistorialPreciosService,
  ) {}

  @Get()
  listar() {
    return this.historialPreciosService.listar();
  }

  @Get('producto/:id_producto')
  listarPorProducto(
    @Param('id_producto', ParseIntPipe) id_producto: number,
  ) {
    return this.historialPreciosService.listarPorProducto(id_producto);
  }

  @Get('producto/:id_producto/activo')
  obtenerActivoPorProducto(
    @Param('id_producto', ParseIntPipe) id_producto: number,
  ) {
    return this.historialPreciosService.obtenerActivoPorProducto(
      id_producto,
    );
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.historialPreciosService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearHistorialPrecioDto) {
    return this.historialPreciosService.crear(datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.historialPreciosService.eliminar(id);
  }
}