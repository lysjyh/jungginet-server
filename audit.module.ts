import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemEventEntity } from './item-event.entity';
import { AuditService } from './audit.service';

@Module({ imports: [TypeOrmModule.forFeature([ItemEventEntity])], providers: [AuditService], exports: [AuditService] })
export class AuditModule {}
