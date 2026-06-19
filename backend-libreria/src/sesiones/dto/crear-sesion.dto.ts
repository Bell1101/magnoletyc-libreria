import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class CrearSesionDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_usuario debe ser un número entero.' })
  id_usuario!: number;

  @IsOptional()
  @IsString({ message: 'El equipo debe ser texto.' })
  @Length(2, 150, {
    message: 'El equipo debe tener entre 2 y 150 caracteres.',
  })
  equipo?: string;
}