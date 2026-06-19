import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Producto } from '../../productos/entidades/producto.entity';
import { Tienda } from '../../tiendas/entidades/tienda.entity';

@Entity('stock_sucursales')
export class StockSucursal {
  @PrimaryGeneratedColumn()
  id_stock!: number;

  @Column({ type: 'int', nullable: false })
  id_producto!: number;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'id_producto' })
  producto!: Producto;

  @Column({ type: 'int', nullable: true })
  id_tienda!: number | null;

  @ManyToOne(() => Tienda, { nullable: true })
  @JoinColumn({ name: 'id_tienda' })
  tienda!: Tienda | null;

  // Temporal: luego eliminaremos nombre_sucursal cuando todo use id_tienda.
  @Column({ type: 'varchar', length: 100, nullable: false })
  nombre_sucursal!: string;

  @Column({ type: 'int', default: 0 })
  stock!: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  area!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}