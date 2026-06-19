import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class ActualizarUsuarioDto {
  @IsOptional()
  @IsString({ message: 'El nombre debe ser texto.' })
  @Length(2, 100, {
    message: 'El nombre debe tener entre 2 y 100 caracteres.',
  })
  nombre?: string;

  @IsOptional()
  @IsString({ message: 'El usuario debe ser texto.' })
  @Length(3, 50, {
    message: 'El usuario debe tener entre 3 y 50 caracteres.',
  })
  usuario?: string;

  @IsOptional()
  @IsEmail({}, { message: 'El correo no tiene un formato válido.' })
  correo?: string;

  @IsOptional()
  @IsString({ message: 'La contraseña debe ser texto.' })
  @Length(6, 50, {
    message: 'La contraseña debe tener entre 6 y 50 caracteres.',
  })
  password?: string;

  @IsOptional()
  @IsString({ message: 'El rol debe ser texto.' })
  @IsIn(['admin', 'vendedor', 'almacen', 'cliente'], {
    message: 'El rol debe ser admin, vendedor, almacen o cliente.',
  })
  rol?: string;
}