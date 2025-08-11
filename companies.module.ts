import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompanyEntity } from './company.entity';
import { SiteEntity } from './site.entity';

@Module({ imports: [TypeOrmModule.forFeature([CompanyEntity, SiteEntity])], exports: [TypeOrmModule] })
export class CompaniesModule {}
