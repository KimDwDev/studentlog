import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService)

  // 포트 번호 지정
  const port = config.get("NEST_PORT")

  // 허용 가능한 호스츠 지정
  const frontend_hosts : string[] = config.get("NEST_FRONTEND_ALLOWED_HOSTS").split(",")
  const backend_hosts : string[] = config.get("NEST_BACKEND_ALLOWED_HOSTS").split(",")
  const allowed_hosts = [ ...frontend_hosts, ...backend_hosts ]

  app.enableCors({
    origin : allowed_hosts,
    methods : "GET,POST,OPTIONS",
    allowedHeaders : "Content-Type, origin, X-Requested-With",
    credentials : true,
  })

  await app.listen(port);
}
bootstrap();
