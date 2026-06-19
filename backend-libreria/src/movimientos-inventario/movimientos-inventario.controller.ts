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

import { MovimientosInventarioService } from './movimientos-inventario.service';
import { CrearMovimientoInventarioDto } from './dto/crear-movimiento-inventario.dto';
import { ActualizarMovimientoInventarioDto } from './dto/actualizar-movimiento-inventario.dto';

@Controller('movimientos-inventario')
export class MovimientosInventarioController {
  constructor(
    private readonly movimientosInventarioService: MovimientosInventarioService,
  ) {}

  @Get()
  listar() {
    return this.movimientosInventarioService.listar();
  }

  @Get('producto/:id_producto')
  listarPorProducto(
    @Param('id_producto', ParseIntPipe) id_producto: number,
  ) {
    return this.movimientosInventarioService.listarPorProducto(id_producto);
  }

  @Get('stock/:id_stock')
  listarPorStock(@Param('id_stock', ParseIntPipe) id_stock: number) {
    return this.movimientosInventarioService.listarPorStock(id_stock);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.movimientosInventarioService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearMovimientoInventarioDto) {
    return this.movimientosInventarioService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarMovimientoInventarioDto,
  ) {
    return this.movimientosInventarioService.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.movimientosInventarioService.eliminar(id);
  }
}