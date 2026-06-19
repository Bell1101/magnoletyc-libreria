import { Type } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';

export class CrearCuentaCobrarDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_venta debe ser un número entero.' })
  id_venta!: number;

  @Type(() => Number)
  @IsInt({ message: 'El id_cliente debe ser un número entero.' })
  id_cliente!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El monto_total debe ser un número.' })
  @Min(0, { message: 'El monto_total no puede ser negativo.' })
  monto_total?: number;
}