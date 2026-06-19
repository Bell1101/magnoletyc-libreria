import { Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

import { CrearDetalleVentaDto } from './crear-detalle-venta.dto';

export class CrearVentaDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_cliente debe ser un número entero.' })
  id_cliente?: number;

  @Type(() => Number)
  @IsInt({ message: 'El id_usuario debe ser un número entero.' })
  id_usuario!: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_metodo_pago debe ser un número entero.' })
  @Min(1, { message: 'El id_metodo_pago debe ser mayor a 0.' })
  id_metodo_pago?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El descuento_total debe ser un número.' })
  @Min(0, { message: 'El descuento_total no puede ser negativo.' })
  descuento_total?: number;

  // Temporal: para aceptar el nombre que actualmente manda el frontend
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El descuento debe ser un número.' })
  @Min(0, { message: 'El descuento no puede ser negativo.' })
  descuento?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'cliente_por_pagar debe ser 0 o 1.' })
  @IsIn([0, 1], { message: 'cliente_por_pagar solo puede ser 0 o 1.' })
  cliente_por_pagar?: number;

  @IsOptional()
  @IsString({ message: 'La observación debe ser texto.' })
  observacion?: string;

  @IsArray({ message: 'Los detalles deben enviarse como una lista.' })
  @IsNotEmpty({ message: 'Debe enviar al menos un producto en la venta.' })
  @ValidateNested({ each: true })
  @Type(() => CrearDetalleVentaDto)
  detalles!: CrearDetalleVentaDto[];
}