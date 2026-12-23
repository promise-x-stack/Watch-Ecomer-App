import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService{
    createUser():object{
        return {message: "User created successfully"};
    }
}