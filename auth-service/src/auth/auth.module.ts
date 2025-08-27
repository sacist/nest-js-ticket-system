import { Module } from '@nestjs/common';
import { TokenService } from './token.service';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
@Module({
    exports:[TokenService],
    providers:[TokenService,AuthService],
    controllers:[AuthController],
    imports:[UsersModule]
})
export class AuthModule {}
