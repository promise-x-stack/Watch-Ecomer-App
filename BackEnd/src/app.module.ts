import { Module } from '@nestjs/common';
import { UsersModule } from './Users/Users.module.js';

@Module({
  imports: [UsersModule]
})
export class AppModule {}
