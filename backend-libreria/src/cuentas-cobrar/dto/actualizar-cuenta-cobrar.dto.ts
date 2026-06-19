import { Type } from 'class-transformer';
import {
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';

export class ActualizarCuentaCobrarDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El monto_total debe ser un número.' })
  @Min(0, { message: 'El monto_total no puede ser negativo.' })
  monto_total?: number;
}