import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class CrearProveedorDto {
  @IsString({ message: 'El nombre debe ser texto.' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @Length(2, 120, {
    message: 'El nombre debe tener entre 2 y 120 caracteres.',
  })
  nombre!: string;

  @IsOptional()
  @IsString({ message: 'La razón social debe ser texto.' })
  @Length(2, 150, {
    message: 'La razón social debe tener entre 2 y 150 caracteres.',
  })
  razon_social?: string;

  @IsOptional()
  @IsString({ message: 'El NIT debe ser texto.' })
  @Length(3, 30, {
    message: 'El NIT debe tener entre 3 y 30 caracteres.',
  })
  nit?: string;

  @IsOptional()
  @IsString({ message: 'El celular debe ser texto.' })
  @Length(5, 30, {
    message: 'El celular debe tener entre 5 y 30 caracteres.',
  })
  celular?: string;

  @IsOptional()
  @IsEmail({}, { message: 'El correo no tiene un formato válido.' })
  correo?: string;

  @IsOptional()
  @IsString({ message: 'La dirección debe ser texto.' })
  @Length(3, 255, {
    message: 'La dirección debe tener entre 3 y 255 caracteres.',
  })
  direccion?: string;
}