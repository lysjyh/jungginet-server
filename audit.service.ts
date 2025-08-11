import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ItemEventEntity } from './item-event.entity';

@Injectable()
export class AuditService {
  constructor(@InjectRepository(ItemEventEntity) private repo: Repository<ItemEventEntity>) {}
  logItemEvent(itemId: number, fromStatus: string | null, toStatus: string, payload: any) {
    return this.repo.save({ item: { id: itemId } as any, fromStatus: fromStatus ?? undefined, toStatus, payload });
  }
}
