import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, Min } from 'class-validator';

export class CrearDetalleCompraDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_producto debe ser un número entero.' })
  id_producto!: number;

  // Ahora es opcional porque el backend puede buscar o crear el stock
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_stock debe ser un número entero.' })
  id_stock?: number;

  @Type(() => Number)
  @IsInt({ message: 'La cantidad debe ser un número entero.' })
  @Min(1, { message: 'La cantidad debe ser mayor a 0.' })
  cantidad!: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio de compra debe ser un número.' })
  @Min(0, { message: 'El precio de compra no puede ser negativo.' })
  precio_compra!: number;
}