import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ClientesService } from './clientes.service';
import { CrearClienteDto } from './dto/crear-cliente.dto';
import { ActualizarClienteDto } from './dto/actualizar-cliente.dto';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  listar() {
    return this.clientesService.listar();
  }

  @Get('activos')
  listarActivos() {
    return this.clientesService.listarActivos();
  }

  @Get('buscar')
  buscarPorNombre(@Query('nombre') nombre: string) {
    return this.clientesService.buscarPorNombre(nombre);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.clientesService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearClienteDto) {
    return this.clientesService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarClienteDto,
  ) {
    return this.clientesService.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.clientesService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.clientesService.activar(id);
  }

  @Delete(':id')
  eliminacionLogica(@Param('id', ParseIntPipe) id: number) {
    return this.clientesService.eliminacionLogica(id);
  }
}
