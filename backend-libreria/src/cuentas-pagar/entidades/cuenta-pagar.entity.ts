import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Compra } from '../../compras/entidades/compra.entity';
import { Proveedor } from '../../proveedores/entidades/proveedor.entity';

@Entity('cuentas_pagar')
export class CuentaPagar {
  @PrimaryGeneratedColumn()
  id_cuenta_pagar!: number;

  @Column({ type: 'int', nullable: false })
  id_compra!: number;

  @ManyToOne(() => Compra)
  @JoinColumn({ name: 'id_compra' })
  compra!: Compra;

  @Column({ type: 'int', nullable: false })
  id_proveedor!: number;

  @ManyToOne(() => Proveedor)
  @JoinColumn({ name: 'id_proveedor' })
  proveedor!: Proveedor;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  monto_total!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  saldo!: number;

  @Column({ type: 'datetime', nullable: true })
  fecha_de_pago!: Date | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;
}