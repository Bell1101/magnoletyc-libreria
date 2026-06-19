import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn()
  id_cliente!: number;

  @Column({ type: 'varchar', length: 120, nullable: false })
  nombre!: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  razon_social!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  nit!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  celular!: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  direccion!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;

  @CreateDateColumn()
  fecha_creacion!: Date;

  @UpdateDateColumn()
  fecha_actualizacion!: Date;
}