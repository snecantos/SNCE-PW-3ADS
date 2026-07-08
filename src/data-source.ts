import 'dotenv/config';

import { DataSource } from 'typeorm';

import { Usuario } from './usuarios/entidades/usuario.entity';
import { Mesa } from './mesas/entidades/mesa.entity';
import { Reserva } from './reservas/entidades/reserva.entity';

export default new DataSource({
  type: 'postgres',

  host: process.env.DB_HOST,

  port: Number(process.env.DB_PORT),

  username: process.env.DB_USERNAME,

  password: process.env.DB_PASSWORD,

  database: process.env.DB_DATABASE,

  synchronize: false,

  logging: true,

  entities: [
    Usuario,
    Mesa,
    Reserva,
  ],

  migrations: [
    'src/migrations/*.ts',
  ],
});