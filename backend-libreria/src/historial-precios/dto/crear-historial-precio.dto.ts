import { Type } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  Min,
} from 'class-validator';

export class CrearHistorialPrecioDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_producto debe ser un número entero.' })
  id_producto!: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio_compra debe ser un número.' })
  @Min(0, { message: 'El precio_compra no puede ser negativo.' })
  precio_compra!: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio_venta debe ser un número.' })
  @Min(0, { message: 'El precio_venta no puede ser negativo.' })
  precio_venta!: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El margen_ganancia debe ser un número.' })
  @Min(0, { message: 'El margen_ganancia no puede ser negativo.' })
  margen_ganancia!: number;
}