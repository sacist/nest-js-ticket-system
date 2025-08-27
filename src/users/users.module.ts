import { Module } from '@nestjs/common'
import { UserSchema,User } from './schemas/user.schema'
import {MongooseModule} from '@nestjs/mongoose'
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { AuthClientModule } from 'src/auth/auth-client.module';
@Module({
    imports:[
        MongooseModule.forFeature([
            {name:User.name,schema:UserSchema}
        ]),
        AuthClientModule
    ],
    controllers:[UsersController],
    providers:[UsersService],
    exports:[MongooseModule]
})
export class UsersModule {}
