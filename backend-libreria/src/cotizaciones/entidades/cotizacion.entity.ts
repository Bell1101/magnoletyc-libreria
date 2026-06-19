import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Usuario } from '../../usuarios/entidades/usuario.entity';
import { Cliente } from '../../clientes/entidades/cliente.entity';
import { DetalleCotizacion } from './detalle-cotizacion.entity';

@Entity('cotizaciones')
export class Cotizacion {
  @PrimaryGeneratedColumn()
  IdCotizacion!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  Fecha!: Date;

  @Column({ type: 'int', nullable: false })
  IdUsuario!: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'IdUsuario' })
  usuario!: Usuario;

  @Column({ type: 'int', nullable: false })
  id_cliente!: number;

  @ManyToOne(() => Cliente)
  @JoinColumn({ name: 'id_cliente' })
  cliente!: Cliente;

  @Column({ type: 'int', default: 7 })
  DiasValidez!: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  TiempoEntrega!: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  LugarEntrega!: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  FormaPago!: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  Total!: number;

  @OneToMany(() => DetalleCotizacion, (detalle) => detalle.cotizacion)
  detalles!: DetalleCotizacion[];
}