import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Producto } from '../../productos/entidades/producto.entity';

@Entity('historial_precios')
export class HistorialPrecio {
  @PrimaryGeneratedColumn()
  id_historial!: number;

  @Column({ type: 'int', nullable: false })
  id_producto!: number;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'id_producto' })
  producto!: Producto;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio_compra!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio_venta!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  margen_ganancia!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_inicio!: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_fin!: Date | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}