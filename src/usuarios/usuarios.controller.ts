import { Controller, Post, Body, Get } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { Usuario } from '../entities/usuario.entity';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post('registro')
  async registrar(@Body() body: { nombre: string; correo: string; contrasena: string }) {
    return await this.usuariosService.registrar(body);
  }

  @Post('login')
  async login(@Body() body: { correo: string; contrasena: string }) {
    return await this.usuariosService.login(body.correo, body.contrasena);
  }

  @Get()
  async listar(): Promise<Usuario[]> {
    return await this.usuariosService.obtenerTodos();
  }
}