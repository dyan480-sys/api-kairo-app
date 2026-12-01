import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { Usuario } from './entities/usuario.entity';
import { ObrasModule } from './obras/obras.module'; // Importación correcta
import { Obra } from './entities/obra.entity';

@Module({
  imports: [
    // 1. Configuración de Base de Datos
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres', // Asegúrate que esta sea tu contraseña real
      database: 'kairo_db',
      entities: [Usuario, Obra], // Aquí van las entidades globales si las tienes
      synchronize: false,
      namingStrategy: null,
      autoLoadEntities: true,
    }),
    
    // 2. Módulos de la aplicación (AL MISMO NIVEL QUE TypeOrmModule)
    UsuariosModule,
    ObrasModule, // <--- AQUÍ VA, NO DENTRO DE TypeOrmModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}