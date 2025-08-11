import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { RequestItemEntity } from '../requests/entities/request-item.entity';

@Entity('item_events')
export class ItemEventEntity {
  @PrimaryGeneratedColumn('increment') id: number;
  @ManyToOne(() => RequestItemEntity) @JoinColumn({ name: 'item_id' }) item: RequestItemEntity;
  @Column({ name: 'from_status', nullable: true }) fromStatus?: string;
  @Column({ name: 'to_status' }) toStatus: string;
  @Column({ type: 'jsonb', nullable: true }) payload?: any;
  @Column({ name: 'created_at', type: 'timestamptz', default: () => 'now()' }) createdAt: Date;
}
