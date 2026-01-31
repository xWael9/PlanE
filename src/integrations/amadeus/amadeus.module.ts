import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AmadeusService } from './amadeus.service';
import { AmadeusFlightService } from './services/amadeus-flight.service';
import { AmadeusHotelService } from './services/amadeus-hotel.service';
import { AmadeusCarService } from './services/amadeus-car.service';

@Module({
  imports: [ConfigModule],
  providers: [
    AmadeusService,
    AmadeusFlightService,
    AmadeusHotelService,
    AmadeusCarService,
  ],
  exports: [
    AmadeusService,
    AmadeusFlightService,
    AmadeusHotelService,
    AmadeusCarService,
  ],
})
export class AmadeusModule {}
