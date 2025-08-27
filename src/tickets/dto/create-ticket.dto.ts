import { IsString,IsNotEmpty } from "class-validator";

export class CreateTicketDto{
    @IsString()
    @IsNotEmpty()
    title:string

    @IsString()
    @IsNotEmpty()
    text:string
}