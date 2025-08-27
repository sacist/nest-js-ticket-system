import { Injectable,UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-custom";
import { Inject,Logger } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom,timeout } from "rxjs";
import { AUTH_CLIENT } from "./auth-client.module";
import { UserRole } from "src/users/schemas/user.schema";

export interface UserFromRequest{
    _id:string,
    role:UserRole
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy,'jwt'){
    private readonly logger=new Logger(JwtStrategy.name)

    constructor(
        @Inject(AUTH_CLIENT) private readonly authClient:ClientProxy,
    ){
        super()
    }
    async validate(req:Request):Promise<UserFromRequest>{
        const authHeader=(req.headers as any).authorization
        if(!authHeader){
            throw new UnauthorizedException('No authorization header provided')
        }

        const token=authHeader.replace('Bearer ','')

        try {
            const user=await firstValueFrom(
                this.authClient.send('auth.validate',{token}).pipe(timeout(5000))
            )
            return user
        } catch (e) {
            this.logger.error('Auth service error',e)
            throw e
        }

    }
}