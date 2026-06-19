import { IsNotEmpty, IsString } from 'class-validator';

export class CrearCategoriaDto {
  @IsString({ message: 'El nombre_categoria debe ser texto.' })
  @IsNotEmpty({ message: 'El nombre_categoria es obligatorio.' })
  nombre_categoria!: string;
}