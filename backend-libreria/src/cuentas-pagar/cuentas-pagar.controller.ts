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

import { CuentasPagarService } from './cuentas-pagar.service';
import { CrearCuentaPagarDto } from './dto/crear-cuenta-pagar.dto';
import { ActualizarCuentaPagarDto } from './dto/actualizar-cuenta-pagar.dto';

@Controller('cuentas-pagar')
export class CuentasPagarController {
  constructor(private readonly cuentasPagarService: CuentasPagarService) {}

  @Get()
  listar() {
    return this.cuentasPagarService.listar();
  }

  @Get('activas')
  listarActivas() {
    return this.cuentasPagarService.listarActivas();
  }

  @Get('proveedor/:id_proveedor')
  listarPorProveedor(
    @Param('id_proveedor', ParseIntPipe) id_proveedor: number,
  ) {
    return this.cuentasPagarService.listarPorProveedor(id_proveedor);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasPagarService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearCuentaPagarDto) {
    return this.cuentasPagarService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarCuentaPagarDto,
  ) {
    return this.cuentasPagarService.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasPagarService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasPagarService.activar(id);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasPagarService.eliminar(id);
  }
}