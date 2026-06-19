import { Type } from 'class-transformer';
import {
  IsDateString,
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';

export class ActualizarCuentaPagarDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El monto_total debe ser un número.' })
  @Min(0, { message: 'El monto_total no puede ser negativo.' })
  monto_total?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El saldo debe ser un número.' })
  @Min(0, { message: 'El saldo no puede ser negativo.' })
  saldo?: number;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha_de_pago debe ser una fecha válida.' })
  fecha_de_pago?: string;
}