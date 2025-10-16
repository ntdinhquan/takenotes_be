import { Module } from '@nestjs/common';
import { AppController, CatsController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.modules';

@Module({
  imports: [UserModule],
  controllers: [AppController, CatsController],
  providers: [AppService],
})
export class AppModule {}
