import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CrearMetodoPagoDto {
  @IsString({ message: 'El nombre debe ser texto.' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @Length(2, 80, {
    message: 'El nombre debe tener entre 2 y 80 caracteres.',
  })
  nombre!: string;
}