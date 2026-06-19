import { IsOptional, IsString } from 'class-validator';

export class ActualizarArqueoCajaDto {
  @IsOptional()
  @IsString({ message: 'La observacion debe ser texto.' })
  observacion?: string;
}