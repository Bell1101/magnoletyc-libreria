import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class CrearUsuarioDto {
  @IsString({ message: 'El nombre debe ser texto.' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @Length(2, 100, {
    message: 'El nombre debe tener entre 2 y 100 caracteres.',
  })
  nombre!: string;

  @IsString({ message: 'El usuario debe ser texto.' })
  @IsNotEmpty({ message: 'El usuario es obligatorio.' })
  @Length(3, 50, {
    message: 'El usuario debe tener entre 3 y 50 caracteres.',
  })
  usuario!: string;

  @IsOptional()
  @IsEmail({}, { message: 'El correo no tiene un formato válido.' })
  correo?: string;

  @IsString({ message: 'La contraseña debe ser texto.' })
  @IsNotEmpty({ message: 'La contraseña es obligatoria.' })
  @Length(6, 50, {
    message: 'La contraseña debe tener entre 6 y 50 caracteres.',
  })
  password!: string;

  @IsOptional()
  @IsString({ message: 'El rol debe ser texto.' })
  @IsIn(['admin', 'vendedor', 'almacen', 'cliente'], {
    message: 'El rol debe ser admin, vendedor, almacen o cliente.',
  })
  rol?: string;
}