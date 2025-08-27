import { Module } from '@nestjs/common';
import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';
import {MongooseModule} from '@nestjs/mongoose'
import { Ticket,TicketSchema } from './schemas/tickets.schema';

@Module({
  controllers: [TicketsController],
  providers: [TicketsService],
  imports:[
    MongooseModule.forFeature([
      {name:Ticket.name,schema:TicketSchema}
    ])
  ],
  exports:[MongooseModule]
})
export class TicketsModule {}
