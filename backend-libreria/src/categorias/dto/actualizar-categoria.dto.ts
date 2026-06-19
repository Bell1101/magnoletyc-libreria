import { IsOptional, IsString } from 'class-validator';

export class ActualizarCategoriaDto {
  @IsOptional()
  @IsString({ message: 'El nombre_categoria debe ser texto.' })
  nombre_categoria?: string;
}