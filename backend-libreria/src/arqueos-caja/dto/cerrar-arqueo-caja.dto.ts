import { Type } from 'class-transformer';
import {
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CerrarArqueoCajaDto {
  @Type(() => Number)
  @IsNumber({}, { message: 'El monto_final debe ser un número.' })
  @Min(0, { message: 'El monto_final no puede ser negativo.' })
  monto_final!: number;

  @IsOptional()
  @IsString({ message: 'La observacion debe ser texto.' })
  observacion?: string;
}