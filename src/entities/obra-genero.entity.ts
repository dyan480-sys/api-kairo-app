import { Entity, PrimaryColumn } from 'typeorm';

//  Tabla intermedia catalogo."Obra_Genero" (llave compuesta)
@Entity({ name: 'Obra_Genero', schema: 'catalogo' })
export class ObraGenero {
  @PrimaryColumn({ name: 'id_obra' })
  id_obra: number;

  @PrimaryColumn({ name: 'id_genero' })
  id_genero: number;
}