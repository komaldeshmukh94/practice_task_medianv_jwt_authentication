import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';

@Module({
  providers: [UserService],
  // one module can not use dependency of other module with exports we have to define what servcies other module can use.
  exports:[UserService],
  controllers: [UserController]
})
export class UserModule {}
