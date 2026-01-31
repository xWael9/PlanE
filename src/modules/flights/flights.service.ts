import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { FlightBooking } from './entities/flight-booking.entity';
import { AmadeusFlightService } from '../../integrations/amadeus/services/amadeus-flight.service';
import { FlightSearchDto, FlightPricingDto } from './dto/flight-search.dto';

@Injectable()
export class FlightsService {
  private readonly logger = new Logger(FlightsService.name);
  private readonly CACHE_TTL = 300; // 5 minutes

  constructor(
    @InjectRepository(FlightBooking)
    private readonly flightBookingRepo: Repository<FlightBooking>,
    private readonly amadeusFlightService: AmadeusFlightService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async searchFlights(searchDto: FlightSearchDto) {
    const cacheKey = `flights:search:${JSON.stringify(searchDto)}`;

    // Try to get from cache, but don't fail if cache is not working
    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) {
        this.logger.debug('Returning cached flight results');
        return cached;
      }
    } catch (cacheError) {
      this.logger.warn('Cache read failed, proceeding without cache', cacheError);
    }

    try {
      const results = await this.amadeusFlightService.searchFlights(searchDto);
      // Try to cache results, but don't fail if cache is not working
      try {
        await this.cacheManager.set(cacheKey, results, this.CACHE_TTL);
      } catch (cacheError) {
        this.logger.warn('Cache write failed', cacheError);
      }
      return results;
    } catch (error) {
      this.logger.error('Flight search failed', error);
      throw new BadRequestException('Unable to search flights');
    }
  }

  async getFlightPrice(pricingDto: FlightPricingDto) {
    try {
      return await this.amadeusFlightService.priceFlightOffers(pricingDto as any);
    } catch (error) {
      this.logger.error('Flight pricing failed', error);
      throw new BadRequestException('Unable to get flight price');
    }
  }

  async createBooking(userId: string, flightData: any) {
    const booking = this.flightBookingRepo.create({
      userId,
      ...flightData,
      status: 'pending',
    });
    return this.flightBookingRepo.save(booking);
  }

  async getUserBookings(userId: string, page = 1, limit = 10) {
    const [bookings, total] = await this.flightBookingRepo.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
      relations: ['segments'],
    });
    return { bookings, total, page, limit };
  }

  async getBookingById(id: string, userId: string) {
    return this.flightBookingRepo.findOne({
      where: { id, userId },
      relations: ['segments'],
    });
  }

  async cancelBooking(id: string, userId: string) {
    const booking = await this.getBookingById(id, userId);
    if (!booking) throw new BadRequestException('Booking not found');
    if (booking.status === 'cancelled') throw new BadRequestException('Already cancelled');

    booking.status = 'cancelled';
    return this.flightBookingRepo.save(booking);
  }
}
