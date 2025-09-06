import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { AuthContentService } from './auth.service.content';

@Global()
@Module({
  providers : [
    PrismaService,
    ConfigService, 

    AuthContentService,
  ],

  // 다른모듈에서 사용가능하게 함
  exports : [
    AuthContentService,
  ]  
})
export class AuthModule {}
