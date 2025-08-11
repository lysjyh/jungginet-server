import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('increment') id: number;
  @Column({ unique: true }) email: string;
  @Column({ name: 'password_hash' }) passwordHash: string;
  @Column({ default: 'client' }) role: 'client' | 'owner' | 'admin';
  @Column() name: string;
  @Column({ name: 'is_active', default: true }) isActive: boolean;
}
