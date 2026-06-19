import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('metodos_pago')
export class MetodoPago {
  @PrimaryGeneratedColumn()
  id_metodo_pago!: number;

  @Column({ type: 'varchar', length: 80, nullable: false, unique: true })
  nombre!: string;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}