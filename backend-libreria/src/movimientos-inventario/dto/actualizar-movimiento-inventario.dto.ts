import { IsOptional, IsString, Length } from 'class-validator';

export class ActualizarMovimientoInventarioDto {
  @IsOptional()
  @IsString({ message: 'El motivo debe ser texto.' })
  @Length(2, 255, {
    message: 'El motivo debe tener entre 2 y 255 caracteres.',
  })
  motivo?: string;
}