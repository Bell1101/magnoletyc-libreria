import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id_usuario!: number;

  @Column({ type: 'varchar', length: 150, nullable: false })
  nombre!: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: false })
  usuario!: string;

  @Column({ type: 'varchar', length: 150, unique: true, nullable: true })
  correo!: string | null;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    select: false,
  })
  password_hash!: string;

  @Column({ type: 'varchar', length: 50, default: 'vendedor' })
  rol!: string;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;

  @CreateDateColumn()
  fecha_creacion!: Date;

  @UpdateDateColumn()
  fecha_actualizacion!: Date;
}