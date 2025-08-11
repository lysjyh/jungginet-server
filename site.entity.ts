import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CompanyEntity } from './company.entity';
@Entity('sites')
export class SiteEntity {
  @PrimaryGeneratedColumn('increment') id: number;
  @ManyToOne(() => CompanyEntity)
  @JoinColumn({ name: 'company_id' }) company: CompanyEntity;
  @Column() name: string;
  @Column({ nullable: true }) address?: string;
}
