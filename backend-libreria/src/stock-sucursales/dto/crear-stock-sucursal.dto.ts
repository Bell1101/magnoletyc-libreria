import {
  IsInt,
  IsOptional,
  IsString,
  Length,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CrearStockSucursalDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_producto debe ser un número entero.' })
  id_producto!: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_tienda debe ser un número entero.' })
  id_tienda?: number;

  @IsOptional()
  @IsString({ message: 'El nombre de la sucursal debe ser texto.' })
  @Length(2, 100, {
    message: 'El nombre de la sucursal debe tener entre 2 y 100 caracteres.',
  })
  nombre_sucursal?: string;

  @Type(() => Number)
  @IsInt({ message: 'El stock debe ser un número entero.' })
  @Min(0, { message: 'El stock no puede ser negativo.' })
  stock!: number;

  @IsOptional()
  @IsString({ message: 'El área debe ser texto.' })
  @Length(1, 100, {
    message: 'El área debe tener máximo 100 caracteres.',
  })
  area?: string;
}