import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Proveedor } from '../../proveedores/entidades/proveedor.entity';
import { Usuario } from '../../usuarios/entidades/usuario.entity';
import { MetodoPago } from '../../metodos-pago/entidades/metodo-pago.entity';
import { DetalleCompra } from './detalle-compra.entity';

@Entity('compras')
export class Compra {
  @PrimaryGeneratedColumn()
  id_compra!: number;

  @Column({ type: 'int', nullable: false })
  id_proveedor!: number;

  @ManyToOne(() => Proveedor)
  @JoinColumn({ name: 'id_proveedor' })
  proveedor!: Proveedor;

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
  total!: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  observacion!: string | null;

  @Column({ type: 'tinyint', default: 0 })
  proveedor_por_pagar!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_compra!: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_pago!: Date | null;

  @Column({ type: 'tinyint', default: 1 })
  activo!: number;

  @OneToMany(() => DetalleCompra, (detalle) => detalle.compra)
  detalles!: DetalleCompra[];
}