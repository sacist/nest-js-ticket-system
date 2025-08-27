import { Injectable } from '@nestjs/common';
import { TokenService } from './token.service';
import { UserDocument } from 'src/users/users.schema';

@Injectable()
export class AuthService {
  constructor(private tokenService:TokenService) {}

  
  login(user: Omit<UserDocument, 'password'>) {
    const payload = { _id: user._id.toString(), email: user.email, role: user.role }
    return this.tokenService.getToken(payload)
  }
}
