import { Module } from '@nestjs/common';
import { TypeOrmModule } from 'typeorm';
import dataSource from './typeorm-datasource';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CompaniesModule } from './companies/companies.module';
import { EquipmentsModule } from './equipments/equipments.module';
import { RequestsModule } from './requests/requests.module';
import { AuditModule } from './audit/audit.module';

import { HealthController } from './health.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSource.options as any),
    AuthModule,
    UsersModule,
    CompaniesModule,
    EquipmentsModule,
    RequestsModule,
    AuditModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
