import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // solo deja la data que se esta esperando
      forbidNonWhitelisted: true // idica que no puede mandar otras propiedades
    })
  )

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
