import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuariosRepository: Repository<Usuario>,
  ) {}

  // Registrar un usuario nuevo con validaciones estrictas
  async registrar(datos: { nombre: string; correo: string; contrasena: string }) {
    
    // 1. Validaciones básicas de formato
    if (!datos.nombre || !datos.correo || !datos.contrasena) {
      throw new BadRequestException('Todos los campos son obligatorios.');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(datos.correo)) {
      throw new BadRequestException('El formato del correo electrónico no es válido.');
    }

    if (datos.contrasena.length < 8) {
      throw new BadRequestException('La contraseña debe tener al menos 8 caracteres.');
    }

    if (datos.nombre.trim().length === 0) {
      throw new BadRequestException('El nombre no puede estar vacío.');
    }

    // 2. VALIDACIÓN DE NOMBRE DE USUARIO ÚNICO
    const existeNombre = await this.usuariosRepository.findOne({ where: { nombre: datos.nombre } });
    if (existeNombre) {
      throw new ConflictException('El nombre de usuario "' + datos.nombre + '" ya está en uso. Por favor elige otro.');
    }

    // 3. VALIDACIÓN DE CORREO ÚNICO
    const existeCorreo = await this.usuariosRepository.findOne({ where: { correo: datos.correo } });
    if (existeCorreo) {
      throw new ConflictException('Este correo electrónico ya está registrado en KAIRO.');
    }

    // 4. Crear y guardar
    // Nota: No enviamos 'monedas' aquí porque la BD tiene DEFAULT 50, 
    // pero TypeORM lo manejará automáticamente.
    const nuevoUsuario = this.usuariosRepository.create(datos);
    return await this.usuariosRepository.save(nuevoUsuario);
  }

  // Validar las credenciales para iniciar sesión
  async login(correo: string, contrasena: string) {
    if (!correo || !contrasena) {
      throw new BadRequestException('Correo y contraseña son requeridos.');
    }

    const usuario = await this.usuariosRepository.findOne({
      where: { correo, contrasena },
    });

    if (!usuario) {
      throw new UnauthorizedException('Credenciales incorrectas. Verifica tu correo o contraseña.');
    }

    // 5. RETORNO ACTUALIZADO: Incluimos las monedas para el perfil
    return {
      mensaje: 'Inicio de sesión exitoso',
      usuario: {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        correo: usuario.correo,
        monedas: usuario.monedas, // <--- AGREGADO: Para que el frontend muestre el saldo
      },
    };
  }

  async obtenerTodos() {
    return await this.usuariosRepository.find();
  }
}