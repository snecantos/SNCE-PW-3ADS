import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ReservasController } from './reservas.controller';
import { ReservasService } from './reservas.service';

import { Reserva } from './entidades/reserva.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Mesa } from '../mesas/entidades/mesa.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Reserva,
      Usuario,
      Mesa,
    ]),
  ],
  controllers: [ReservasController],
  providers: [ReservasService],
})
export class ReservasModule {}