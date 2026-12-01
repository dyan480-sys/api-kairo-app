import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Obra } from '../entities/obra.entity';
import { Genero } from '../entities/genero.entity';       // ✅ NUEVO
import { Capitulo } from '../entities/capitulo.entity';   // ✅ NUEVO
import { ObraGenero } from '../entities/obra-genero.entity'; // ✅ NUEVO
import { ObrasController } from './obras.controller';
import { ObrasService } from './obras.service';

@Module({
  imports: [TypeOrmModule.forFeature([Obra, Genero, Capitulo, ObraGenero])], // ✅ AGREGADOS
  controllers: [ObrasController],
  providers: [ObrasService],
})
export class ObrasModule {}