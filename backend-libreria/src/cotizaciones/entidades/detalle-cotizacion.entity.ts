import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Cotizacion } from './cotizacion.entity';
import { Producto } from '../../productos/entidades/producto.entity';

@Entity('detalle_cotizacion')
export class DetalleCotizacion {
  @PrimaryGeneratedColumn({ name: 'IdDetalle' })
  IdDetalle!: number;

  @Column({ name: 'IdCotizacion', type: 'int', nullable: false })
  IdCotizacion!: number;

  @ManyToOne(() => Cotizacion, (cotizacion) => cotizacion.detalles)
  @JoinColumn({ name: 'IdCotizacion' })
  cotizacion!: Cotizacion;

  @Column({ name: 'IdProducto', type: 'int', nullable: false })
  IdProducto!: number;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'IdProducto' })
  producto!: Producto;

  @Column({ name: 'Precio', type: 'decimal', precision: 10, scale: 2, nullable: false })
  Precio!: number;

  @Column({ name: 'Cantidad', type: 'int', nullable: false })
  Cantidad!: number;

  @Column({ name: 'Descuento', type: 'decimal', precision: 10, scale: 2, default: 0 })
  Descuento!: number;

  @Column({ name: 'IVA', type: 'decimal', precision: 10, scale: 2, default: 0 })
  IVA!: number;

  @Column({ name: 'Subtotal', type: 'decimal', precision: 10, scale: 2, nullable: false })
  Subtotal!: number;
}