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

import { CuentasCobrarService } from './cuentas-cobrar.service';
import { CrearCuentaCobrarDto } from './dto/crear-cuenta-cobrar.dto';
import { ActualizarCuentaCobrarDto } from './dto/actualizar-cuenta-cobrar.dto';

@Controller('cuentas-cobrar')
export class CuentasCobrarController {
  constructor(private readonly cuentasCobrarService: CuentasCobrarService) {}

  @Get()
  listar() {
    return this.cuentasCobrarService.listar();
  }

  @Get('activas')
  listarActivas() {
    return this.cuentasCobrarService.listarActivas();
  }

  @Get('cliente/:id_cliente')
  listarPorCliente(@Param('id_cliente', ParseIntPipe) id_cliente: number) {
    return this.cuentasCobrarService.listarPorCliente(id_cliente);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasCobrarService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearCuentaCobrarDto) {
    return this.cuentasCobrarService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarCuentaCobrarDto,
  ) {
    return this.cuentasCobrarService.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasCobrarService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasCobrarService.activar(id);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.cuentasCobrarService.eliminar(id);
  }
}