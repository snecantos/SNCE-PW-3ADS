import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Usuario } from '../../usuarios/entidades/usuario.entity';
import { Mesa } from '../../mesas/entidades/mesa.entity';

@Entity('reservas')
export class Reserva {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  fecha!: string;

  @Column()
  hora!: string;

  @Column()
  cantidad_personas!: number;

  @Column()
  estado!: string;

  @ManyToOne(() => Usuario)
  @JoinColumn({
    name: 'usuario_id',
  })
  usuario!: Usuario;

  @ManyToOne(() => Mesa)
  @JoinColumn({
    name: 'mesa_id',
  })
  mesa!: Mesa;
}
