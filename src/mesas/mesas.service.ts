import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Mesa } from './entidades/mesa.entity';
import { CreateMesaDto } from './dto/create-mesa.dto';

@Injectable()
export class MesasService {
  constructor(
    @InjectRepository(Mesa)
    private mesaRepository: Repository<Mesa>,
  ) {}

  create(createMesaDto: CreateMesaDto) {
    const mesa = this.mesaRepository.create(createMesaDto);

    return this.mesaRepository.save(mesa);
  }

  findAll() {
    return this.mesaRepository.find();
  }

  findOne(id: number) {
    return this.mesaRepository.findOneBy({ id });
  }

  remove(id: number) {
    return this.mesaRepository.delete(id);
  }
}