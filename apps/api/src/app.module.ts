import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from '../lib/auth/auth';
import { createPinoHttpOptions } from '../lib/logger/pino-config';

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: createPinoHttpOptions(),
    }),
    // Better auth registered last
    AuthModule.forRoot({
      auth, disableGlobalAuthGuard: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
