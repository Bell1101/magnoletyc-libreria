import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Venta } from '../../ventas/entidades/venta.entity';
import { Cliente } from '../../clientes/entidades/cliente.entity';

@Entity('cuentas_cobrar')
export class CuentaCobrar {
  @PrimaryGeneratedColumn()
  id_cuenta_cobrar!: number;

  @Column({ type: 'int', nullable: false })
  id_venta!: number;

  @ManyToOne(() => Venta)
  @JoinColumn({ name: 'id_venta' })
  venta!: Venta;

  @Column({ type: 'int', nullable: false })
  id_cliente!: number;

  @ManyToOne(() => Cliente)
  @JoinColumn({ name: 'id_cliente' })
  cliente!: Cliente;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  monto_total!: number;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}