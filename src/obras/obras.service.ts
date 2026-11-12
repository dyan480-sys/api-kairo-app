// src/obras/obras.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Obra } from '../entities/obra.entity';

@Injectable()
export class ObrasService {
  constructor(
    @InjectRepository(Obra)
    private obrasRepository: Repository<Obra>,
  ) {}

  findAll(): Promise<Obra[]> {
    return this.obrasRepository.find();
  }

  findOne(id: number): Promise<Obra> {
    return this.obrasRepository.findOne({ where: { id_obra: id } });
  }
}