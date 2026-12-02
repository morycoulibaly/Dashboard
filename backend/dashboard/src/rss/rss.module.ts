import { Module } from '@nestjs/common';
import { RssController } from './rss.controller';
import { RssService } from './rss.service';
import { UserModule } from '../user/user.module';

@Module({
  controllers: [RssController],
  providers: [RssService],
  imports: [UserModule],
})
export class RssModule {}
