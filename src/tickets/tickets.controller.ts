import { Controller,Body, Post, UseGuards, Request, Put} from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UpdateTicketDto } from './dto/update-ticket.dto';

@Controller('tickets')
export class TicketsController {
    constructor(
        private readonly ticketsService:TicketsService
    ){}
    
    @UseGuards(JwtAuthGuard)
    @Post()
    async create(@Body() dto:CreateTicketDto, @Request() req){

        return this.ticketsService.createTicket(dto.title,dto.text,req.user._id)
    }

    @UseGuards(JwtAuthGuard)
    @Put()
    async updateTicket(@Body() dto:UpdateTicketDto, @Request() req){
        return this.ticketsService.updateTicket(dto,req.user)
    }
}
