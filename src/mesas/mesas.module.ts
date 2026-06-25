import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MesasController } from './mesas.controller';
import { MesasService } from './mesas.service';
import { Mesa } from './entidades/mesa.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Mesa]),
  ],
  controllers: [MesasController],
  providers: [MesasService],
})
export class MesasModule {}