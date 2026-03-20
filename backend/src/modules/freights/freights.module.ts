import { Module } from '@nestjs/common';
import { FreightsController } from './freights.controller';
import { FreightsService } from './freights.service';

@Module({
  controllers: [FreightsController],
  providers: [FreightsService],
})
export class FreightsModule {}