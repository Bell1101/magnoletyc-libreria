import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class ActualizarVentaDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El id_metodo_pago debe ser un número entero.' })
  @Min(1, { message: 'El id_metodo_pago debe ser mayor a 0.' })
  id_metodo_pago?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'cliente_por_pagar debe ser 0 o 1.' })
  @IsIn([0, 1], { message: 'cliente_por_pagar solo puede ser 0 o 1.' })
  cliente_por_pagar?: number;

  @IsOptional()
  @IsString({ message: 'La observación debe ser texto.' })
  observacion?: string;
}