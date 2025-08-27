import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { Ticket, TicketDocument, TicketStatus } from './schemas/tickets.schema';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { UserFromRequest } from 'src/auth/jwt.strategy';
import { UserRole } from 'src/users/schemas/user.schema';
@Injectable()
export class TicketsService {
    constructor(
        @InjectModel(Ticket.name) private ticketRepository: Model<TicketDocument>
    ) { }

    async createTicket(title: string, text: string, _id: string): Promise<Ticket> {
        const ticket = new this.ticketRepository({
            title,
            text,
            createdBy: new Types.ObjectId(_id),
            status: TicketStatus.NEW
        })
        return ticket.save()
    }
    async updateTicket(dto: UpdateTicketDto, user: UserFromRequest) {
        const ticket = await this.ticketRepository.findById(dto.ticket_id)
        if (!ticket) throw new NotFoundException('Ticket is not found')

        if (ticket.status === TicketStatus.DONE) {
            throw new ForbiddenException('Ticket cannot be modified after completion, consider creating new ticket')
        }

        if (dto.status !== TicketStatus.REJECTED && user.role === UserRole.CLIENT) {
            throw new ForbiddenException("You don't have rights to interact with this ticket")
        }
        if (user.role === UserRole.CLIENT && ticket.createdBy.toString() !== user._id) {
            throw new ForbiddenException("You cannot reject someone else's ticket")
        }
        if (dto.response) ticket.response = dto.response
        ticket.status = dto.status
        ticket.handledBy = new Types.ObjectId(user._id)
        return ticket.save()

    }
}
