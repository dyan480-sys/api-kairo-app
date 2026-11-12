import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// CAMBIO CLAVE: schema ahora es 'seguridad' (antes era 'login')
@Entity({ name: 'Usuarios', schema: 'seguridad' })
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'id_usuario' })
  id_usuario: number;

  @Column({ name: 'nombre' })
  nombre: string;

  @Column({ name: 'correo' })
  correo: string;

  // Usamos 'contrasena' sin ñ para coincidir con la BD
  @Column({ name: 'contrasena' })
  contrasena: string;

  // Nuevo campo para el sistema de economía (EDT 2.7)
  @Column({ name: 'monedas', default: 50 })
  monedas: number;
}