import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document,Types } from 'mongoose';
import { User } from 'src/users/schemas/user.schema';

export enum TicketStatus{
    NEW='new',
    IN_PROGRESS='in_progress',
    DONE='done',
    REJECTED='rejected'
}

export type TicketDocument=Ticket&Document

@Schema({timestamps:true})
export class Ticket{
    @Prop({required:true})
    title:string

    @Prop({required:true})
    text:string

    @Prop({
        enum:TicketStatus,
        default:TicketStatus.NEW,
        type:String
    })
    status:TicketStatus

    @Prop({
        required:true,
        type:Types.ObjectId,
        ref:User.name
    })
    createdBy:Types.ObjectId

    @Prop({type:Types.ObjectId,ref:User.name})
    handledBy?:Types.ObjectId

    @Prop()
    response?:string
}

export const TicketSchema=SchemaFactory.createForClass(Ticket)