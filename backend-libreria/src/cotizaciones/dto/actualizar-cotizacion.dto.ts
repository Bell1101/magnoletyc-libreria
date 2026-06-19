import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class ActualizarCotizacionDto {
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
}