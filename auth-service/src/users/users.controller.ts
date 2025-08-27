import { Controller } from '@nestjs/common';
import { TokenService } from 'src/auth/token.service';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { UsersService, UserWithoutPwd } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

export interface ICreateUserResponse {
    message: string
    user: UserWithoutPwd
    token: string
}

@Controller('users')
export class UsersController {
    constructor(
        private readonly tokenService: TokenService,
        private readonly usersService: UsersService
    ) { }

    @MessagePattern('user.create')
    async createUser(@Payload() dto: CreateUserDto): Promise<ICreateUserResponse | null> {
        console.log(dto);
        try {
            const user = await this.usersService.create(dto)
            const token = this.tokenService.getToken({
                userId: user._id.toString(),
                email: user.email,
                role: user.role
            });
            return { message: 'User created successfully', token, user }
        } catch (e) {
            throw new RpcException({
                message: e.message || 'Authorization Error',
                statusCode: e.status||401
            })
        }
    }

}
