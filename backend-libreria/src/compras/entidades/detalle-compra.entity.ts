import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Compra } from './compra.entity';
import { Producto } from '../../productos/entidades/producto.entity';
import { StockSucursal } from '../../stock-sucursales/entidades/stock-sucursal.entity';

@Entity('detalle_compras')
export class DetalleCompra {
  @PrimaryGeneratedColumn()
  id_detalle_compra!: number;

  @Column({ type: 'int', nullable: false })
  id_compra!: number;

  @ManyToOne(() => Compra, (compra) => compra.detalles)
  @JoinColumn({ name: 'id_compra' })
  compra!: Compra;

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
  precio_compra!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  subtotal!: number;
}