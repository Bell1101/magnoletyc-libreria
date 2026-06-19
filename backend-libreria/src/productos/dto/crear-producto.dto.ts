import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CrearProductoDto {
  @IsString({ message: 'El nombre debe ser texto.' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  nombre!: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio_compra debe ser un número.' })
  @Min(0, { message: 'El precio_compra no puede ser negativo.' })
  precio_compra!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El margen_ganancia debe ser un número.' })
  @Min(0, { message: 'El margen_ganancia no puede ser negativo.' })
  margen_ganancia?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El precio_venta debe ser un número.' })
  @Min(0, { message: 'El precio_venta no puede ser negativo.' })
  precio_venta?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El iva debe ser un número.' })
  @Min(0, { message: 'El iva no puede ser negativo.' })
  iva?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El stock_ideal debe ser un número entero.' })
  @Min(0, { message: 'El stock_ideal no puede ser negativo.' })
  stock_ideal?: number;

  @IsOptional()
  @IsString({ message: 'La imagen debe ser texto.' })
  imagen?: string;

  // Temporal: todavía se acepta categoria texto para no romper compatibilidad
  @IsOptional()
  @IsString({ message: 'La categoria debe ser texto.' })
  categoria?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_categoria debe ser un número entero.' })
  id_categoria?: number;

  @IsOptional()
  @IsString({ message: 'La marca debe ser texto.' })
  marca?: string;

  @IsOptional()
  @IsString({ message: 'El codigo_mercado_virtual debe ser texto.' })
  codigo_mercado_virtual?: string;

  @IsOptional()
  @IsString({ message: 'El codigo_barras debe ser texto.' })
  codigo_barras?: string;

  @Type(() => Number)
  @IsInt({ message: 'El id_unidad debe ser un número entero.' })
  id_unidad!: number;
}