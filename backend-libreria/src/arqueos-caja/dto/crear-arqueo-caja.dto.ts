import { Type } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CrearArqueoCajaDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_usuario debe ser un número entero.' })
  id_usuario!: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El monto_inicial debe ser un número.' })
  @Min(0, { message: 'El monto_inicial no puede ser negativo.' })
  monto_inicial!: number;

  @IsOptional()
  @IsString({ message: 'La observacion debe ser texto.' })
  observacion?: string;
}