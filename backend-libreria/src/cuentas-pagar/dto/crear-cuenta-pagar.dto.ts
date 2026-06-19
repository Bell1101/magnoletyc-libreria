import { Type } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';

export class CrearCuentaPagarDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_compra debe ser un número entero.' })
  id_compra!: number;

  @Type(() => Number)
  @IsInt({ message: 'El id_proveedor debe ser un número entero.' })
  id_proveedor!: number;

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
}