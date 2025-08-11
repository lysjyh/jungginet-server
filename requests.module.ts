import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestHeaderEntity } from './entities/request-header.entity';
import { RequestItemEntity } from './entities/request-item.entity';
import { RequestsService } from './requests.service';
import { RequestsController } from './requests.controller';
import { EquipmentEntity } from '../equipments/equipment.entity';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([RequestHeaderEntity, RequestItemEntity, EquipmentEntity]),
    AuditModule,
  ],
  controllers: [RequestsController],
  providers: [RequestsService],
})
export class RequestsModule {}
