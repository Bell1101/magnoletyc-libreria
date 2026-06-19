import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Usuario } from '../../usuarios/entidades/usuario.entity';

@Entity('permisos_usuario')
export class PermisoUsuario {
  @PrimaryGeneratedColumn()
  id_permiso!: number;

  @Column({ type: 'int', nullable: false, unique: true })
  id_usuario!: number;

  @OneToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario!: Usuario;

  @Column({ type: 'tinyint', default: 0 })
  registro_productos!: number;

  @Column({ type: 'tinyint', default: 0 })
  clientes!: number;

  @Column({ type: 'tinyint', default: 0 })
  proveedores!: number;

  @Column({ type: 'tinyint', default: 0 })
  ventas!: number;

  @Column({ type: 'tinyint', default: 0 })
  compras!: number;

  @Column({ type: 'tinyint', default: 0 })
  inventarios!: number;

  @Column({ type: 'tinyint', default: 0 })
  cotizaciones!: number;

  @Column({ type: 'tinyint', default: 0 })
  gastos!: number;

  @Column({ type: 'tinyint', default: 0 })
  cuentas_cobrar!: number;

  @Column({ type: 'tinyint', default: 0 })
  cuentas_pagar!: number;

  @Column({ type: 'tinyint', default: 0 })
  arqueo_caja!: number;

  @Column({ type: 'tinyint', default: 0 })
  mas_menos_vendidos!: number;

  @Column({ type: 'tinyint', default: 0 })
  consulta_ingresos!: number;

  @Column({ type: 'tinyint', default: 0 })
  estado_resultados!: number;

  @Column({ type: 'tinyint', default: 0 })
  configuraciones!: number;
}