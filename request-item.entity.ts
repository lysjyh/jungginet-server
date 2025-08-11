import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { RequestHeaderEntity } from './request-header.entity';
import { EquipmentEntity } from '../../equipments/equipment.entity';

export type ItemStatus = 'draft'|'matching'|'accepted'|'assigned'|'done'|'settled'|'canceled';

@Entity('request_items')
export class RequestItemEntity {
  @PrimaryGeneratedColumn('increment') id: number;
  @ManyToOne(() => RequestHeaderEntity, (h) => h.items) @JoinColumn({ name: 'header_id' }) header: RequestHeaderEntity;
  @ManyToOne(() => EquipmentEntity) @JoinColumn({ name: 'equipment_id' }) equipment: EquipmentEntity;
  @Column({ name: 'equip_name' }) equipName: string;
  @Column({ type: 'int' }) qty: number;
  @Column({ name: 'unit_price', type: 'int' }) unitPrice: number;
  @Column({ name: 'total_price', type: 'int' }) totalPrice: number;
  @Column({ type: 'varchar', default: 'matching' }) status: ItemStatus;
}
