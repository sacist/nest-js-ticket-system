import { Inject, Injectable,Logger } from '@nestjs/common';
import { CreateUserDto } from './dto/users.dto';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom,timeout } from 'rxjs';
import { AUTH_CLIENT } from 'src/auth/auth-client.module';
import { User } from './schemas/user.schema';

export interface ICreateUserResponse{
    message:string
    user:Omit<User,'password'>
    token:string
}

@Injectable()
export class UsersService {
    private readonly logger=new Logger(UsersService.name)
    constructor(
        @Inject(AUTH_CLIENT) private readonly authClient:ClientProxy
    ){}

    async createUser(dto:CreateUserDto):Promise<ICreateUserResponse>{   
        try {
            const res=await firstValueFrom(
                this.authClient.send('user.create',dto).pipe(timeout(5000))
            )

            return res
        } catch (e) {
            this.logger.error('user creation error',e)
            throw e
        }
    }
}
