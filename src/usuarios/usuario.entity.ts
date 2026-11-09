import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

export class Usuario {
  @PrimaryGeneratedColumn({ name: 'id_usuario' })
  id_usuario!: number;

  @Column({ name: 'nombre', length: 100 })
  nombre!: string;

  @Column({ name: 'correo', length: 100, unique: true })
  correo!: string;

  @Column({ name: 'contraseña', length: 255 })
  contrase_a!: string;
}
