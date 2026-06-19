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

import { ProveedoresService } from './proveedores.service';
import { CrearProveedorDto } from './dto/crear-proveedor.dto';
import { ActualizarProveedorDto } from './dto/actualizar-proveedor.dto';

@Controller('proveedores')
export class ProveedoresController {
  constructor(private readonly proveedoresService: ProveedoresService) {}

  @Get()
  listar() {
    return this.proveedoresService.listar();
  }

  @Get('activos')
  listarActivos() {
    return this.proveedoresService.listarActivos();
  }

  @Get('buscar')
  buscarPorNombre(@Query('nombre') nombre: string) {
    return this.proveedoresService.buscarPorNombre(nombre);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.proveedoresService.buscarPorId(id);
  }

  @Post()
  crear(@Body() datos: CrearProveedorDto) {
    return this.proveedoresService.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarProveedorDto,
  ) {
    return this.proveedoresService.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseIntPipe) id: number) {
    return this.proveedoresService.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', ParseIntPipe) id: number) {
    return this.proveedoresService.activar(id);
  }

  @Delete(':id')
  eliminacionLogica(@Param('id', ParseIntPipe) id: number) {
    return this.proveedoresService.eliminacionLogica(id);
  }
}