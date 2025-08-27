import { Injectable } from "@nestjs/common";
import * as jwt from 'jsonwebtoken'
import { ConfigService } from "@nestjs/config";

@Injectable()
export class TokenService{
    constructor(
        private readonly configService:ConfigService
    ){}

    getToken(payload:object):string{
        const token=jwt.sign(payload,this.configService.get('JWT_SECRET') as string,{
            expiresIn:this.configService.get('JWT_EXPIRES')||'1d'
        })
        return token
    }
}
