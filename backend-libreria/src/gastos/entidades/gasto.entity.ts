import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Usuario } from '../../usuarios/entidades/usuario.entity';

@Entity('gastos')
export class Gasto {
  @PrimaryGeneratedColumn()
  id_gasto!: number;

  @Column({ type: 'int', nullable: false })
  id_usuario!: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario!: Usuario;

  @Column({ type: 'varchar', length: 100, nullable: false })
  tipo_gasto!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  monto!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha!: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
  descripcion!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}