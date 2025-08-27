import { Controller } from '@nestjs/common';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import * as jwt from 'jsonwebtoken';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { UsersService } from 'src/users/users.service';

@Controller()
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService
  ) { }
  @MessagePattern('auth.validate')
  validateToken(@Payload() data: { token: string }) {
    try {
      const decoded = jwt.verify(data.token, process.env.JWT_SECRET || 'secretKey')
      if (!decoded || typeof decoded === 'string') {
        throw new RpcException({
        message:'Unauthorized',
        statusCode:401
      })
      }

      return { _id: decoded._id, role: decoded.role }
    } catch (e) {
      console.log(e);

      throw new RpcException({
        message: e.message || 'Unauthorized',
        statusCode:401
      })
    }
  }

  @MessagePattern('auth.login')
  async login(@Payload() data: LoginDto): Promise<string | null> {
    try {
      const user = await this.usersService.validate(data.email, data.password)
      const token = this.authService.login(user)
      return token
    } catch (e) {
      console.log(e);
      throw new RpcException({
        message: e.message || 'Unauthorized',
        statusCode: e.status || 401
      })
    }
  }
}