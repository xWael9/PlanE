import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TravelersController } from './travelers.controller';
import { TravelersService } from './travelers.service';
import { Traveler } from './entities/traveler.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Traveler])],
  controllers: [TravelersController],
  providers: [TravelersService],
  exports: [TravelersService],
})
export class TravelersModule {}
