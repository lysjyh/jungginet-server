import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateRequestDto } from './dto/create-request.dto';
import { RequestsService } from './requests.service';

@Controller()
export class RequestsController {
  constructor(private readonly svc: RequestsService) {}

  @Post('requests')
  create(@Body() dto: CreateRequestDto) { return this.svc.create(dto); }

  @Get('requests/:id/items')
  items(@Param('id') id: number) { return this.svc.findItems(Number(id)); }

  @Post('items/:id/actions/accept')
  accept(@Param('id') id: number) { return this.svc.transition(Number(id), 'accepted'); }

  @Post('items/:id/actions/cancel')
  cancel(@Param('id') id: number) { return this.svc.transition(Number(id), 'canceled'); }

  @Post('items/:id/actions/assign')
  assign(@Param('id') id: number) { return this.svc.transition(Number(id), 'assigned'); }
}
