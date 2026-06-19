import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CrearUnidadDto {
  @IsString({ message: 'El nombre de la unidad debe ser texto.' })
  @IsNotEmpty({ message: 'El nombre de la unidad es obligatorio.' })
  @Length(2, 80, {
    message: 'El nombre de la unidad debe tener entre 2 y 80 caracteres.',
  })
  nombre_unidad!: string;
}