import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  })

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // удаляет лишние поля
      forbidNonWhitelisted: true, // ошибка если есть лишние поля
      transform: true,            // автоматически преобразует типы
      transformOptions: { enableImplicitConversion: true }, // позволяет преобразовывать типы без явного указания @Type()
    }),
  )

  await app.listen(process.env.PORT ?? 5000)
}
bootstrap()