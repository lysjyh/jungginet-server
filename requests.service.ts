import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RequestHeaderEntity } from './entities/request-header.entity';
import { RequestItemEntity } from './entities/request-item.entity';
import { EquipmentEntity } from '../equipments/equipment.entity';
import { CreateRequestDto } from './dto/create-request.dto';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class RequestsService {
  constructor(
    @InjectRepository(RequestHeaderEntity) private headers: Repository<RequestHeaderEntity>,
    @InjectRepository(RequestItemEntity) private items: Repository<RequestItemEntity>,
    @InjectRepository(EquipmentEntity) private eqRepo: Repository<EquipmentEntity>,
    private audit: AuditService,
  ) {}

  async create(dto: CreateRequestDto) {
    const header = await this.headers.save({
      company: { id: dto.company_id } as any,
      site: { id: dto.site_id } as any,
      scheduledAt: new Date(dto.scheduled_at),
    });

    const ents: RequestItemEntity[] = [];
    for (const it of dto.items) {
      const eq = await this.eqRepo.findOne({ where: { id: it.equipment_id } });
      if (!eq) throw new NotFoundException('equipment_not_found');
      const unit = Math.max(it.unit_price, eq.unitPriceMin || 0); // 서버에서 최저가 보정
      const ent = this.items.create({
        header, equipment: eq, equipName: it.equip_name,
        qty: it.qty, unitPrice: unit, totalPrice: unit * it.qty,
        status: 'matching',
      });
      ents.push(ent);
    }
    const saved = await this.items.save(ents);
    // 감사로그: 생성 이벤트
    for (const s of saved) {
      await this.audit.logItemEvent(s.id, null, 'matching', { reason: 'create' });
    }
    return { headerId: header.id, items: saved.map(s => s.id) };
  }

  findItems(headerId: number) {
    return this.items.find({ where: { header: { id: headerId } }, relations: ['equipment'] });
  }

  async transition(itemId: number, to: 'accepted'|'assigned'|'canceled') {
    const item = await this.items.findOne({ where: { id: itemId } });
    if (!item) throw new NotFoundException('item_not_found');
    const from = item.status as any;
    item.status = to as any;
    await this.items.save(item);
    await this.audit.logItemEvent(item.id, from, to, {});
    return { ok: true, itemId };
  }
}
