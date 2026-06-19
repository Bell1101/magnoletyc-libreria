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

import { StockSucursalesService } from './stock-sucursales.service';
import { CrearStockSucursalDto } from './dto/crear-stock-sucursal.dto';
import { ActualizarStockSucursalDto } from './dto/actualizar-stock-sucursal.dto';

@Controller('stock-sucursales')
export class StockSucursalesController {
  constructor(
    private readonly stockSucursalesService: StockSucursalesService,
  ) {}

  @Get()
  listar() {
    return this.stockSucursalesService.listar();
  }

  @Get('activos')
  listarActivos() {
    return this.stockSucursalesService.listarActivos();
  }

  @Get('producto/:id_producto')
  listarPorProducto(
    @Param('id_producto', ParseIntPipe) id_producto: number,
  ) {
    return this.stockSucursalesService.listarPorProducto(id_producto);
  }

  @Get('producto/:id_producto/total')
  obtenerStockTotalProducto(
    @Param('id_producto', ParseIntPipe) id_producto: number,
  ) {
    return this.stockSucursalesService.obtenerStockTotalProducto(id_producto);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.stockSucursalesService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearStockSucursalDto) {
    return this.stockSucursalesService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarStockSucursalDto,
  ) {
    return this.stockSucursalesService.actualizar(id, datos);
  }

  @Patch(':id/aumentar/:cantidad')
  aumentarStock(
    @Param('id', ParseIntPipe) id: number,
    @Param('cantidad', ParseIntPipe) cantidad: number,
  ) {
    return this.stockSucursalesService.aumentarStock(id, cantidad);
  }

  @Patch(':id/disminuir/:cantidad')
  disminuirStock(
    @Param('id', ParseIntPipe) id: number,
    @Param('cantidad', ParseIntPipe) cantidad: number,
  ) {
    return this.stockSucursalesService.disminuirStock(id, cantidad);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.stockSucursalesService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.stockSucursalesService.activar(id);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.stockSucursalesService.eliminar(id);
  }
}