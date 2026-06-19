import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Producto } from '../../productos/entidades/producto.entity';
import { StockSucursal } from '../../stock-sucursales/entidades/stock-sucursal.entity';
import { Usuario } from '../../usuarios/entidades/usuario.entity';

@Entity('movimientos_inventario')
export class MovimientoInventario {
  @PrimaryGeneratedColumn()
  id_movimiento!: number;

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
  id_usuario!: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario!: Usuario;

  @Column({ type: 'int', nullable: false })
  cantidad!: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  motivo!: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha!: Date;
}