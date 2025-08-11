import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('equipments')
export class EquipmentEntity {
  @PrimaryGeneratedColumn('increment') id: number;
  @Column() name: string;
  @Column({ name: 'unit_price_base', type: 'int', default: 0 }) unitPriceBase: number;
  @Column({ name: 'unit_price_min', type: 'int', default: 0 }) unitPriceMin: number;
  @Column({ name: 'custom_allowed', default: false }) customAllowed: boolean;
  @Column({ name: 'is_active', default: true }) isActive: boolean;
}
