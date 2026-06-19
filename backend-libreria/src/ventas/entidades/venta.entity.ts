import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Cliente } from '../../clientes/entidades/cliente.entity';
import { Usuario } from '../../usuarios/entidades/usuario.entity';
import { MetodoPago } from '../../metodos-pago/entidades/metodo-pago.entity';
import { DetalleVenta } from './detalle-venta.entity';

@Entity('ventas')
export class Venta {
  @PrimaryGeneratedColumn()
  id_venta!: number;

  @Column({ type: 'int', nullable: true })
  id_cliente!: number | null;

  @ManyToOne(() => Cliente, { nullable: true })
  @JoinColumn({ name: 'id_cliente' })
  cliente!: Cliente | null;

  @Column({ type: 'int', nullable: false })
  id_usuario!: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario!: Usuario;

  @Column({ type: 'int', nullable: true })
  id_metodo_pago!: number | null;

  @ManyToOne(() => MetodoPago, { nullable: true })
  @JoinColumn({ name: 'id_metodo_pago' })
  metodo_pago!: MetodoPago | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  subtotal!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  descuento_total!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  iva_total!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  total!: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  observacion!: string | null;

  @Column({ type: 'tinyint', default: 0 })
  cliente_por_pagar!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_entrega!: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_pago!: Date | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;

  @OneToMany(() => DetalleVenta, (detalle) => detalle.venta)
  detalles!: DetalleVenta[];
}