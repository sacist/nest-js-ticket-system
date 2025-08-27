import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';


export type UserDocument=User&Document<Types.ObjectId>

export enum UserRole{
    CLIENT='client',
    EMPLOYEE='employee'
}

@Schema({timestamps:true})
export class User{
    @Prop({required:true,unique:true})
    email:string

    @Prop({required:true,select:false})
    password:string

    @Prop({
        type:String,
        enum:UserRole,
        default:UserRole.CLIENT
    })
    role:UserRole
}


export const UserSchema=SchemaFactory.createForClass(User)