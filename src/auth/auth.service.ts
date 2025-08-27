import { Inject, Injectable,Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom,timeout } from 'rxjs';
import { AUTH_CLIENT } from 'src/auth/auth-client.module';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    private readonly logger=new Logger(AuthService.name)
    constructor(
        @Inject(AUTH_CLIENT) private readonly authClient:ClientProxy
    ){}
    async login(dto:LoginDto):Promise<string>{
        try {
            const res=await firstValueFrom(
                this.authClient.send('auth.login',dto).pipe(timeout(5000))
            )
            if(!res){
                throw new Error('Auth service did not respond')
            }
            return res
        } catch (e) {
            this.logger.error('login error',e)
            throw e
        }
    }
}
