import { IsString,IsNotEmpty,IsOptional,IsEnum } from "class-validator";
import { TicketStatus } from "../schemas/tickets.schema";

type UpdatedTicketStatus=Exclude<TicketStatus,TicketStatus.NEW>

export class UpdateTicketDto{
    @IsString()
    @IsNotEmpty()
    ticket_id:string

    @IsString()
    @IsOptional()
    response?:string

    @IsEnum([TicketStatus.DONE,TicketStatus.IN_PROGRESS,TicketStatus.REJECTED])
    status:UpdatedTicketStatus
}