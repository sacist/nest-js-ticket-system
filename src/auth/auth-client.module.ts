import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';


export const AUTH_CLIENT = 'AUTH_CLIENT'

@Module({
    imports: [
        ClientsModule.registerAsync([
            {
                name: AUTH_CLIENT,
                imports: [ConfigModule],
                inject: [ConfigService],
                useFactory: (cfg: ConfigService) => {
                    return {
                        transport: Transport.REDIS,
                        options: {
                            host: cfg.get<string>('REDIS_HOST') ?? '127.0.0.1',
                            port: parseInt(cfg.get<string>('REDIS_PORT') ?? '6379', 10),
                        },
                    }
                }
            }
        ]),
    ],
    exports: [ClientsModule],
})
export class AuthClientModule { }
