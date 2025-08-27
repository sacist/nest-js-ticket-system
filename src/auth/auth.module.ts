import { Module } from '@nestjs/common';
import { JwtStrategy } from './jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { AuthClientModule } from './auth-client.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

@Module({
    imports: [
        PassportModule.register({ defaultStrategy: 'jwt' }),
        AuthClientModule
    ],
    providers: [JwtStrategy, AuthService],
    exports: [PassportModule],
    controllers: [AuthController],
})
export class AuthModule { }
