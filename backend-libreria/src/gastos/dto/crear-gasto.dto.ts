import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CrearGastoDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_usuario debe ser un número entero.' })
  id_usuario!: number;

  @IsString({ message: 'El tipo_gasto debe ser texto.' })
  @IsNotEmpty({ message: 'El tipo_gasto es obligatorio.' })
  tipo_gasto!: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'El monto debe ser un número.' })
  @Min(0, { message: 'El monto no puede ser negativo.' })
  monto!: number;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha debe tener formato válido.' })
  fecha?: string;

  @IsOptional()
  @IsString({ message: 'La descripcion debe ser texto.' })
  descripcion?: string;
}