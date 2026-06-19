import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Unidad } from '../../unidades/entidades/unidad.entity';
import { Categoria } from '../../categorias/entidades/categoria.entity';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn()
  id_producto!: number;

  @Column({ type: 'varchar', length: 180, nullable: false })
  nombre!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio_compra!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  margen_ganancia!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  precio_venta!: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  iva!: number;

  @Column({ type: 'int', default: 0 })
  stock_ideal!: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  imagen!: string | null;

  // Temporal: se mantiene para no romper tienda/buscadores antiguos
  @Column({ type: 'varchar', length: 100, nullable: true })
  categoria!: string | null;

  @Column({ type: 'int', nullable: true })
  id_categoria!: number | null;

  @ManyToOne(() => Categoria, { nullable: true })
  @JoinColumn({ name: 'id_categoria' })
  categoria_relacion!: Categoria | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  marca!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  codigo_mercado_virtual!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  codigo_barras!: string | null;

  @Column({ type: 'int', nullable: false })
  id_unidad!: number;

  @ManyToOne(() => Unidad)
  @JoinColumn({ name: 'id_unidad' })
  unidad!: Unidad;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;

  @CreateDateColumn()
  fecha_creacion!: Date;

  @UpdateDateColumn()
  fecha_actualizacion!: Date;
}