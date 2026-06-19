import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('unidades')
export class Unidad {
  @PrimaryGeneratedColumn()
  id_unidad!: number;

  @Column({ type: 'varchar', length: 80, nullable: false, unique: true })
  nombre_unidad!: string;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;

  @CreateDateColumn()
  fecha_creacion!: Date;

  @UpdateDateColumn()
  fecha_actualizacion!: Date;
}