import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Reserva } from './entidades/reserva.entity';
import { Usuario } from '../usuarios/entidades/usuario.entity';
import { Mesa } from '../mesas/entidades/mesa.entity';

import { CreateReservaDto } from './dto/create-reserva.dto';

@Injectable()
export class ReservasService {
  constructor(
    @InjectRepository(Reserva)
    private reservaRepository: Repository<Reserva>,

    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,

    @InjectRepository(Mesa)
    private mesaRepository: Repository<Mesa>,
  ) {}

  async create(createReservaDto: CreateReservaDto) {
    const usuario = await this.usuarioRepository.findOneBy({
      id: createReservaDto.usuario_id,
    });

    const mesa = await this.mesaRepository.findOneBy({
      id: createReservaDto.mesa_id,
    });

    if (!usuario) {
      throw new Error('Usuario no existe');
    }

    if (!mesa) {
      throw new Error('Mesa no existe');
    }

    if (mesa.estado === 'RESERVADA') {
      throw new Error('La mesa ya está reservada');
    }

    mesa.estado = 'RESERVADA';
    await this.mesaRepository.save(mesa);

    const reserva = new Reserva();

    reserva.fecha = createReservaDto.fecha;
    reserva.hora = createReservaDto.hora;
    reserva.cantidad_personas =
      createReservaDto.cantidad_personas;
    reserva.estado = createReservaDto.estado;

    reserva.usuario = usuario;
    reserva.mesa = mesa;

    return this.reservaRepository.save(reserva);
  }

  findAll() {
    return this.reservaRepository.find({
      relations: {
        usuario: true,
        mesa: true,
      },
    });
  }

  findOne(id: number) {
    return this.reservaRepository.findOne({
      where: { id },
      relations: {
        usuario: true,
        mesa: true,
      },
    });
  }

  remove(id: number) {
    return this.reservaRepository.delete(id);
  }
}