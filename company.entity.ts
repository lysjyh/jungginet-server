import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('companies')
export class CompanyEntity {
  @PrimaryGeneratedColumn('increment') id: number;
  @Column() name: string;
  @Column({ default: 'client' }) type: 'client' | 'owner' | 'mixed';
}
