import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/users.dto';


@Controller('users')
export class UsersController {
    constructor(private readonly usersService:UsersService){}

    @Post('register')
    async registration(@Body() dto:CreateUserDto){
        const res=await this.usersService.createUser(dto)
        return {message:res.message,token:res.token}
    }

}
