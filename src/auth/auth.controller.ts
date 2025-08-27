import { Body, Controller,Post } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}

    @Post()
    async login(@Body() dto:LoginDto){
        const token=await this.authService.login(dto)
        return {message:'login complete',token}
    }
}
