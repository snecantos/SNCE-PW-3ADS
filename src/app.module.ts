import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsuariosModule } from './usuarios/usuarios.module';
import { MesasModule } from './mesas/mesas.module';
import { ReservasModule } from './reservas/reservas.module';
import { Usuario } from './usuarios/entidades/usuario.entity';
import { Mesa } from './mesas/entidades/mesa.entity';
import { Reserva } from './reservas/entidades/reserva.entity';
import { AuthModule } from './auth/auth.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: '12345',
  database: 'SNCE_PW_3ADS',

  synchronize: true,
  logging: true,

entities: [Usuario, Mesa, Reserva]}),

    UsuariosModule,
    MesasModule,
    ReservasModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}