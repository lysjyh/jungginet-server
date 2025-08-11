import { Controller, Get } from '@nestjs/common';
import { EquipmentsService } from './equipments.service';

@Controller('equipments')
export class EquipmentsController {
  constructor(private readonly svc: EquipmentsService) {}
  @Get() findAll() { return this.svc.findAll(); }
}
