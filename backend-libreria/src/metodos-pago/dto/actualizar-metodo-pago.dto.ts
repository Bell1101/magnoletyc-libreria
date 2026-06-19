import { IsOptional, IsString, Length } from 'class-validator';

export class ActualizarMetodoPagoDto {
  @IsOptional()
  @IsString({ message: 'El nombre debe ser texto.' })
  @Length(2, 80, {
    message: 'El nombre debe tener entre 2 y 80 caracteres.',
  })
  nombre?: string;
}