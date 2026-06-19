import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';

export class ActualizarCompraDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_metodo_pago debe ser un número entero.' })
  id_metodo_pago?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'proveedor_por_pagar debe ser 0 o 1.' })
  proveedor_por_pagar?: number;

  @IsOptional()
  @IsString({ message: 'La observacion debe ser texto.' })
  observacion?: string;
}