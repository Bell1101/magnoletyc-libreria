import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tiendas')
export class Tienda {
  @PrimaryGeneratedColumn()
  id_tienda!: number;

  @Column({ type: 'varchar', length: 100, nullable: false })
  nombre_tienda!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  direccion!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}