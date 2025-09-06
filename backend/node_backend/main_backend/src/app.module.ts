import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TestModule, ContentsModule } from './pkgs';
import { AuthModule } from './auth/auth.module';
import * as CookieParser from "cookie-parser"
import { CheckAdminPasswordMiddleware } from './middlewares';

@Module({
  imports: [
    ConfigModule.forRoot({}),
    TestModule,
    AuthModule,
    ContentsModule,
  ],
  providers : [
    ConfigService,
  ]
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    
    consumer
    .apply(CookieParser())
    .forRoutes({ path : "*", method : RequestMethod.ALL })

    consumer
    .apply(CheckAdminPasswordMiddleware)
    .forRoutes({ path :"/content/create/*", method : RequestMethod.POST })
  }
}
