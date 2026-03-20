import { Module } from '@nestjs/common';
import { PrismaModule } from './database/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admin/admin.module';
import { VehiclesModule } from './modules/vehicles/vehicles.module';
import { FreightsModule } from './modules/freights/freights.module';
import { BidsModule } from './modules/bids/bids.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
  PrismaModule,
  UsersModule,
  AuthModule,
  AdminModule,
  VehiclesModule,
  FreightsModule,
  BidsModule,
  NotificationsModule,
  HealthModule,
],
})
export class AppModule {}