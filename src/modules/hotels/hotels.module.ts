import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HotelsController } from './hotels.controller';
import { HotelsService } from './hotels.service';
import { HotelBooking } from './entities/hotel-booking.entity';
import { AmadeusModule } from '../../integrations/amadeus/amadeus.module';

@Module({
  imports: [TypeOrmModule.forFeature([HotelBooking]), AmadeusModule],
  controllers: [HotelsController],
  providers: [HotelsService],
  exports: [HotelsService],
})
export class HotelsModule {}
