import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { SearchAnalytics } from './entities/search-analytics.entity';
import { PriceAlert } from './entities/price-alert.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SearchAnalytics, PriceAlert])],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
