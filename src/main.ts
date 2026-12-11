import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { ENV_SWAGGER_ENABLED_KEY } from './common/const/env-keys-values.const';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const configService = app.get(ConfigService);

  if (configService.get(ENV_SWAGGER_ENABLED_KEY) === 'true') {
    const config = new DocumentBuilder()
      .setTitle('소규모 프라이빗 운동 공간 예약 서비스')
      .setDescription('NestJS 기반 예약 서비스 API 문서')
      .setVersion('1.0')
      .addBasicAuth()
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);
  }
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
