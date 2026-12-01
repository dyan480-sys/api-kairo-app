import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Obra } from '../entities/obra.entity';
import { Genero } from '../entities/genero.entity';
import { Capitulo } from '../entities/capitulo.entity';
import { ObraGenero } from '../entities/obra-genero.entity';

@Injectable()
export class ObrasService {
  constructor(
    @InjectRepository(Obra)
    private obrasRepository: Repository<Obra>,
    // ✅ NUEVO: ahora sí existen estos repositorios
    @InjectRepository(Genero)
    private generoRepository: Repository<Genero>,
    @InjectRepository(Capitulo)
    private capituloRepository: Repository<Capitulo>,
    @InjectRepository(ObraGenero)
    private obraGeneroRepository: Repository<ObraGenero>,
  ) {}

  // ⚠️ NO TOCADO
  findAll(): Promise<Obra[]> {
    return this.obrasRepository.find();
  }

  // ⚠️ NO TOCADO
  findOne(id: number): Promise<Obra> {
    return this.obrasRepository.findOne({ where: { id_obra: id } });
  }

  // ✅ NUEVO: Tu BD guarda 'Accion' sin tilde, pero el frontend envía 'Acción'
  private normalizar(texto: string): string {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  // ✅ NUEVO: Filtro por género usando la tabla intermedia (sin joins frágiles)
  async findByGenero(nombreGenero: string): Promise<Obra[]> {
    const nombre = this.normalizar(nombreGenero);
    const genero = await this.generoRepository.findOne({
      where: { nombre_genero: nombre },
    });
    if (!genero) return [];

    const relaciones = await this.obraGeneroRepository.find({
      where: { id_genero: genero.id_genero },
    });
    const ids = relaciones.map((r) => r.id_obra);
    if (ids.length === 0) return [];

    return this.obrasRepository.find({ where: { id_obra: In(ids) } });
  }

  // ⚠️ TU LÓGICA SE QUEDA IGUAL
  getCapitulosByObra(idObra: number): Promise<Capitulo[]> {
    return this.capituloRepository.find({
      where: { id_obra: idObra },
      order: { numero_capitulo: 'ASC' },
    });
  }
}