import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { CompanyEntity } from '../../companies/company.entity';
import { SiteEntity } from '../../companies/site.entity';
import { RequestItemEntity } from './request-item.entity';

@Entity('request_headers')
export class RequestHeaderEntity {
  @PrimaryGeneratedColumn('increment') id: number;
  @ManyToOne(() => CompanyEntity) @JoinColumn({ name: 'company_id' }) company: CompanyEntity;
  @ManyToOne(() => SiteEntity) @JoinColumn({ name: 'site_id' }) site: SiteEntity;
  @Column({ name: 'scheduled_at', type: 'timestamptz' }) scheduledAt: Date;
  @OneToMany(() => RequestItemEntity, (i) => i.header) items: RequestItemEntity[];
}
