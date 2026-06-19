import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, Min } from 'class-validator';

export class CrearDetalleCotizacionDto {
  @Type(() => Number)
  @IsInt({ message: 'El IdProducto debe ser un número entero.' })
  IdProducto!: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio debe ser un número.' })
  @Min(0, { message: 'El precio no puede ser negativo.' })
  Precio!: number;

  @Type(() => Number)
  @IsInt({ message: 'La cantidad debe ser un número entero.' })
  @Min(1, { message: 'La cantidad debe ser mayor a 0.' })
  Cantidad!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El descuento debe ser un número.' })
  @Min(0, { message: 'El descuento no puede ser negativo.' })
  Descuento?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El IVA debe ser un número.' })
  @Min(0, { message: 'El IVA no puede ser negativo.' })
  IVA?: number;
}