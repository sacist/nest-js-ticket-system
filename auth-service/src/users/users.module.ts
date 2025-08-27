import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UserSchema, User } from './users.schema'
import { MongooseModule } from '@nestjs/mongoose'
import { TokenService } from 'src/auth/token.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema }
    ]),
  ],
  providers: [UsersService,TokenService],
  controllers: [UsersController],
  exports:[MongooseModule,UsersService]
})
export class UsersModule { }
