import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Venta } from './venta.entity';
import { Producto } from '../../productos/entidades/producto.entity';
import { StockSucursal } from '../../stock-sucursales/entidades/stock-sucursal.entity';

@Entity('detalle_ventas')
export class DetalleVenta {
  @PrimaryGeneratedColumn()
  id_detalle_venta!: number;

  @Column({ type: 'int', nullable: false })
  id_venta!: number;

  @ManyToOne(() => Venta)
  @JoinColumn({ name: 'id_venta' })
  venta!: Venta;

  @Column({ type: 'int', nullable: false })
  id_producto!: number;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'id_producto' })
  producto!: Producto;

  @Column({ type: 'int', nullable: false })
  id_stock!: number;

  @ManyToOne(() => StockSucursal)
  @JoinColumn({ name: 'id_stock' })
  stock_sucursal!: StockSucursal;

  @Column({ type: 'int', nullable: false })
  cantidad!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio_unitario!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  costo_unitario!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  descuento!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  iva!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  subtotal!: number;
}