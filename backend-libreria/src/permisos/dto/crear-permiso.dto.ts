import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class CrearPermisoDto {
  @IsInt({ message: 'El id_usuario debe ser un número entero.' })
  id_usuario!: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  registro_productos?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  clientes?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  proveedores?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  ventas?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  compras?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  inventarios?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  cotizaciones?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  gastos?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  cuentas_cobrar?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  cuentas_pagar?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  arqueo_caja?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  mas_menos_vendidos?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  consulta_ingresos?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  estado_resultados?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  configuraciones?: number;
}