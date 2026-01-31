import { Injectable, Logger, BadRequestException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { HotelBooking } from './entities/hotel-booking.entity';
import { AmadeusHotelService } from '../../integrations/amadeus/services/amadeus-hotel.service';
import { HotelSearchDto } from './dto/hotel-search.dto';

@Injectable()
export class HotelsService {
  private readonly logger = new Logger(HotelsService.name);
  private readonly CACHE_TTL = 600; // 10 minutes

  constructor(
    @InjectRepository(HotelBooking)
    private readonly hotelBookingRepo: Repository<HotelBooking>,
    private readonly amadeusHotelService: AmadeusHotelService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async searchHotels(searchDto: HotelSearchDto) {
    const cacheKey = `hotels:search:${JSON.stringify(searchDto)}`;
    const cached = await this.cacheManager.get(cacheKey);
    if (cached) return cached;

    try {
      const results = await this.amadeusHotelService.searchHotelsByCity(searchDto as any);
      await this.cacheManager.set(cacheKey, results, this.CACHE_TTL);
      return results;
    } catch (error) {
      this.logger.error('Hotel search failed', error);
      throw new BadRequestException('Unable to search hotels');
    }
  }

  async getHotelOffers(hotelId: string, checkIn: string, checkOut: string, adults: number) {
    return this.amadeusHotelService.getHotelOffers(hotelId, checkIn, checkOut, adults);
  }

  async createBooking(userId: string, hotelData: any) {
    const booking = this.hotelBookingRepo.create({ userId, ...hotelData, status: 'pending' });
    return this.hotelBookingRepo.save(booking);
  }

  async getUserBookings(userId: string, page = 1, limit = 10) {
    const [bookings, total] = await this.hotelBookingRepo.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { bookings, total, page, limit };
  }

  async cancelBooking(id: string, userId: string) {
    const booking = await this.hotelBookingRepo.findOne({ where: { id, userId } });
    if (!booking) throw new BadRequestException('Booking not found');
    booking.status = 'cancelled';
    return this.hotelBookingRepo.save(booking);
  }
}
