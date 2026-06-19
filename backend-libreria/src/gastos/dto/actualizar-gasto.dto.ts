import { Type } from 'class-transformer';
import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class ActualizarGastoDto {
  @IsOptional()
  @IsString({ message: 'El tipo_gasto debe ser texto.' })
  tipo_gasto?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El monto debe ser un número.' })
  @Min(0, { message: 'El monto no puede ser negativo.' })
  monto?: number;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha debe tener formato válido.' })
  fecha?: string;

  @IsOptional()
  @IsString({ message: 'La descripcion debe ser texto.' })
  descripcion?: string;
}