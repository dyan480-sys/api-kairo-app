// src/obras/obras.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Obra } from '../entities/obra.entity';
import { ObrasController } from './obras.controller'; // Debe coincidir EXACTAMENTE con el nombre del archivo
import { ObrasService } from './obras.service';       // Debe coincidir EXACTAMENTE con el nombre del archivo

@Module({
  imports: [TypeOrmModule.forFeature([Obra])],
  controllers: [ObrasController],
  providers: [ObrasService],
})
export class ObrasModule {}