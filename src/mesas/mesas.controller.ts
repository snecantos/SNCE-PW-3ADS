import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Delete,
} from '@nestjs/common';

import { MesasService } from './mesas.service';
import { CreateMesaDto } from './dto/create-mesa.dto';

@Controller('mesas')
export class MesasController {
  constructor(
    private readonly mesasService: MesasService,
  ) {}

  @Post()
  create(
    @Body() createMesaDto: CreateMesaDto,
  ) {
    return this.mesasService.create(createMesaDto);
  }

  @Get()
  findAll() {
    return this.mesasService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.mesasService.findOne(id);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.mesasService.remove(id);
  }
}