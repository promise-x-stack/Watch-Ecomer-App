import { Controller, Post, HttpCode, HttpStatus, Body } from "@nestjs/common";
import { UserService } from "./User.service.js";

@Controller("/auth")
export class UserController{
    constructor(private readonly userService: UserService){}

    @HttpCode(HttpStatus.OK)
    @Post("/signup")
    async createUser(@Body() data:any):Promise<object>{
        return this.userService.createUser();
    }
}