import { Module } from '@nestjs/common';
import { UserService } from './User.service.js';
import { UserController } from './User.controller.js';

@Module({
    controllers: [UserController],
    providers: [UserService]
})
export class UsersModule {}