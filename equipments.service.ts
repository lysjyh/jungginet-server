import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EquipmentEntity } from './equipment.entity';

@Injectable()
export class EquipmentsService {
  constructor(@InjectRepository(EquipmentEntity) private repo: Repository<EquipmentEntity>) {}
  findAll() { return this.repo.find({ where: { isActive: true } }); }
}
