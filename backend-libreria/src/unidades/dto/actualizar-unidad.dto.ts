import { IsOptional, IsString, Length } from 'class-validator';

export class ActualizarUnidadDto {
  @IsOptional()
  @IsString({ message: 'El nombre de la unidad debe ser texto.' })
  @Length(2, 80, {
    message: 'El nombre de la unidad debe tener entre 2 y 80 caracteres.',
  })
  nombre_unidad?: string;
}