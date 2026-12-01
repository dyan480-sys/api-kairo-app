import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

//  Mapea catalogo."Generos" (con mayúscula, como está en tu BD)
@Entity({ name: 'Generos', schema: 'catalogo' })
export class Genero {
  @PrimaryGeneratedColumn({ name: 'id_genero' })
  id_genero: number;

  @Column({ name: 'nombre_genero' })
  nombre_genero: string;
}