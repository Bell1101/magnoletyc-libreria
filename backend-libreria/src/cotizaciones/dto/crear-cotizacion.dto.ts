import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

import { CrearDetalleCotizacionDto } from './crear-detalle-cotizacion.dto';

export class CrearCotizacionDto {
  @Type(() => Number)
  @IsInt({ message: 'El IdUsuario debe ser un número entero.' })
  IdUsuario!: number;

  @Type(() => Number)
  @IsInt({ message: 'El id_cliente debe ser un número entero.' })
  id_cliente!: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'DiasValidez debe ser un número entero.' })
  @Min(1, { message: 'DiasValidez debe ser mayor a 0.' })
  DiasValidez?: number;

  @IsOptional()
  @IsString({ message: 'TiempoEntrega debe ser texto.' })
  TiempoEntrega?: string;

  @IsOptional()
  @IsString({ message: 'LugarEntrega debe ser texto.' })
  LugarEntrega?: string;

  @IsOptional()
  @IsString({ message: 'FormaPago debe ser texto.' })
  FormaPago?: string;

  @IsArray({ message: 'Los detalles deben ser una lista.' })
  @ValidateNested({ each: true })
  @Type(() => CrearDetalleCotizacionDto)
  detalles!: CrearDetalleCotizacionDto[];
}