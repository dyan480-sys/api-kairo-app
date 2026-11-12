import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'obras', schema: 'catalogo' }) // Esto está bien
export class Obra {
  @PrimaryGeneratedColumn({ name: 'id_obra' })
  id_obra: number;

  @Column({ name: 'titulo' })
  titulo: string;

  @Column({ name: 'autor' })
  autor: string;

  @Column({ name: 'descripcion', type: 'text', nullable: true })
  descripcion: string;
  
  @Column({ name: 'tipo_obra', nullable: true })
  tipo_obra: string;
}