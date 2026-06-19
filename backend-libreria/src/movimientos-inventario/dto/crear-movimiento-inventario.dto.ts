import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  Length,
} from 'class-validator';

export class CrearMovimientoInventarioDto {
  @Type(() => Number)
  @IsInt({ message: 'El id_producto debe ser un número entero.' })
  id_producto!: number;

  @Type(() => Number)
  @IsInt({ message: 'El id_stock debe ser un número entero.' })
  id_stock!: number;

  @Type(() => Number)
  @IsInt({ message: 'El id_usuario debe ser un número entero.' })
  id_usuario!: number;

  @Type(() => Number)
  @IsInt({ message: 'La cantidad debe ser un número entero.' })
  cantidad!: number;

  @IsString({ message: 'El motivo debe ser texto.' })
  @IsNotEmpty({ message: 'El motivo es obligatorio.' })
  @Length(2, 255, {
    message: 'El motivo debe tener entre 2 y 255 caracteres.',
  })
  motivo!: string;
}