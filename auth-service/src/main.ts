import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {MicroserviceOptions,Transport} from '@nestjs/microservices'
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule,{
    transport:Transport.REDIS,
    options:{
      host:process.env.REDIS_HOST||'127.0.0.1',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
    }
  });
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, 
    forbidNonWhitelisted: true, 
    transform: true,
  }));
  await app.listen()
  console.log('Auth microservice is running...')
}
bootstrap();
