import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilita el acceso desde tu app móvil
  app.enableCors();

  // Escucha en el puerto 3000
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();