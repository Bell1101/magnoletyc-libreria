import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

import { CrearDetalleCompraDto } from './crear-detalle-compra.dto';

export class CrearCompraDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_proveedor debe ser un número entero.' })
  id_proveedor!: number;

  @Type(() => Number)
  @IsInt({ message: 'El id_usuario debe ser un número entero.' })
  id_usuario!: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_metodo_pago debe ser un número entero.' })
  id_metodo_pago?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_tienda debe ser un número entero.' })
  id_tienda?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'proveedor_por_pagar debe ser 0 o 1.' })
  proveedor_por_pagar?: number;

  @IsOptional()
  @IsString({ message: 'La observacion debe ser texto.' })
  observacion?: string;

  @IsArray({ message: 'Los detalles deben ser una lista.' })
  @ValidateNested({ each: true })
  @Type(() => CrearDetalleCompraDto)
  detalles!: CrearDetalleCompraDto[];
}