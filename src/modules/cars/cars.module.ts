import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';
import { CarBooking } from './entities/car-booking.entity';
import { AmadeusModule } from '../../integrations/amadeus/amadeus.module';

@Module({
  imports: [TypeOrmModule.forFeature([CarBooking]), AmadeusModule],
  controllers: [CarsController],
  providers: [CarsService],
  exports: [CarsService],
})
export class CarsModule {}
