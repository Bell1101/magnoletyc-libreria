import { IsOptional, IsString, Length } from 'class-validator';

export class ActualizarSesionDto {
  @IsOptional()
  @IsString({ message: 'El equipo debe ser texto.' })
  @Length(2, 150, {
    message: 'El equipo debe tener entre 2 y 150 caracteres.',
  })
  equipo?: string;
}