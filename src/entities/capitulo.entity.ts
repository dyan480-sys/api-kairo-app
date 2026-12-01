import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

//  Mapea catalogo."Capitulos"
@Entity({ name: 'Capitulos', schema: 'catalogo' })
export class Capitulo {
  @PrimaryGeneratedColumn({ name: 'id_capitulo' })
  id_capitulo: number;

  @Column({ name: 'id_obra' })
  id_obra: number;

  @Column({ name: 'numero_capitulo' })
  numero_capitulo: number;

  @Column({ name: 'titulo_capitulo', nullable: true })
  titulo_capitulo: string;

  @Column({ name: 'contenido_url', nullable: true, length: 500 })
  contenido_url: string;

  @Column({ name: 'orden_lectura', nullable: true })
  orden_lectura: number;

  @Column({ name: 'costo_monedas', nullable: true, default: 0 })
  costo_monedas: number;
}