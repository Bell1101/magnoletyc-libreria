import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Usuario } from '../../usuarios/entidades/usuario.entity';

@Entity('arqueos_caja')
export class ArqueoCaja {
  @PrimaryGeneratedColumn()
  id_arqueo!: number;

  @Column({ type: 'int', nullable: false })
  id_usuario!: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario!: Usuario;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_apertura!: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_cierre!: Date | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  monto_inicial!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  total_ventas!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  total_compras!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  total_gastos!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  monto_final!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  diferencia!: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  observacion!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}