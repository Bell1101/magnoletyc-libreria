import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class ActualizarTiendaDto {
  @IsOptional()
  @IsString({ message: 'El nombre_tienda debe ser texto.' })
  @MinLength(2, { message: 'El nombre_tienda debe tener al menos 2 caracteres.' })
  @MaxLength(100, { message: 'El nombre_tienda no debe superar 100 caracteres.' })
  nombre_tienda?: string;

  @IsOptional()
  @IsString({ message: 'La direccion debe ser texto.' })
  @MaxLength(255, { message: 'La direccion no debe superar 255 caracteres.' })
  direccion?: string;
}