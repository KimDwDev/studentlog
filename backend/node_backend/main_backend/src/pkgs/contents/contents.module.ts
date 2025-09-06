import { Module } from '@nestjs/common';
import { ContentsService } from './contents.service';
import { ContentsController } from './contents.controller';
import { AuthContentService, PrismaService } from 'src/auth';
import { ConfigService } from '@nestjs/config';

@Module({
  providers: [
    ContentsService,

    AuthContentService,
    PrismaService,
    ConfigService,
  ],
  controllers : [
    ContentsController
  ],
})
export class ContentsModule {}
