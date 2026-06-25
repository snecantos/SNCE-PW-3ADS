import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('mesas')
export class Mesa {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  numero!: number;

  @Column()
  capacidad!: number;

  @Column()
  estado!: string;
}