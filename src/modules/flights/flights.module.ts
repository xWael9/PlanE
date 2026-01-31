import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FlightsController } from './flights.controller';
import { FlightsService } from './flights.service';
import { FlightBooking } from './entities/flight-booking.entity';
import { FlightSegment } from './entities/flight-segment.entity';
import { AmadeusModule } from '../../integrations/amadeus/amadeus.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([FlightBooking, FlightSegment]),
    AmadeusModule,
  ],
  controllers: [FlightsController],
  providers: [FlightsService],
  exports: [FlightsService],
})
export class FlightsModule {}
