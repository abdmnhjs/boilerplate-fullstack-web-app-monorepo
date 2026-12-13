import { NestFactory } from "@nestjs/core";
import { Logger } from "nestjs-pino";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false, // Required for Better Auth
    bufferLogs: true,
  });
  app.enableCors({
    origin: ["http://localhost:3000"],
    credentials: true,
  });
  app.useLogger(app.get(Logger));
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();