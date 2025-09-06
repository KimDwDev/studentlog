import { Module } from '@nestjs/common';
import { TestController } from './test.controller';
import { TestService } from './test.service';
import { ConfigService } from '@nestjs/config';

@Module({
  controllers : [
    TestController,
  ],
  providers : [
    TestService,
    
    ConfigService,
  ],
})
export class TestModule {}
