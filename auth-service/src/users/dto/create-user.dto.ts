import { IsEmail,IsNotEmpty,MinLength,IsEnum,IsOptional, isEmail } from "class-validator";
import { UserRole } from "../users.schema";

export class CreateUserDto{
    @IsEmail()
    email:string

    @IsNotEmpty()
    @MinLength(8)
    password:string

    @IsOptional()
    @IsEnum(UserRole)
    role?:UserRole
}