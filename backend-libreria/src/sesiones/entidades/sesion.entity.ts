import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Usuario } from '../../usuarios/entidades/usuario.entity';

@Entity('sesiones')
export class Sesion {
  @PrimaryGeneratedColumn()
  id_sesion!: number;

  @Column({ type: 'int', nullable: false })
  id_usuario!: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario!: Usuario;

  @Column({ type: 'varchar', length: 150, nullable: true })
  equipo!: string | null;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_inicio!: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_cierre!: Date | null;

  @Column({ type: 'tinyint', default: 1 })
  activa!: number;
}