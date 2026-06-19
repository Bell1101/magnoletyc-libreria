import { Type } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';

export class CrearDetalleVentaDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_producto debe ser un número entero.' })
  id_producto!: number;

  // Ahora es opcional porque el backend puede buscarlo por id_producto
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_stock debe ser un número entero.' })
  id_stock?: number;

  @Type(() => Number)
  @IsInt({ message: 'La cantidad debe ser un número entero.' })
  @Min(1, { message: 'La cantidad debe ser mayor a 0.' })
  cantidad!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El precio_unitario debe ser un número.' })
  @Min(0, { message: 'El precio_unitario no puede ser negativo.' })
  precio_unitario?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El costo_unitario debe ser un número.' })
  @Min(0, { message: 'El costo_unitario no puede ser negativo.' })
  costo_unitario?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El descuento debe ser un número.' })
  @Min(0, { message: 'El descuento no puede ser negativo.' })
  descuento?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El iva debe ser un número.' })
  @Min(0, { message: 'El iva no puede ser negativo.' })
  iva?: number;
}