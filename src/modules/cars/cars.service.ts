import { Injectable, Logger, BadRequestException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { CarBooking } from './entities/car-booking.entity';
import { AmadeusCarService } from '../../integrations/amadeus/services/amadeus-car.service';
import { CarSearchDto } from './dto/car-search.dto';

@Injectable()
export class CarsService {
  private readonly logger = new Logger(CarsService.name);
  private readonly CACHE_TTL = 600; // 10 minutes

  constructor(
    @InjectRepository(CarBooking)
    private readonly carBookingRepo: Repository<CarBooking>,
    private readonly amadeusCarService: AmadeusCarService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async searchCars(searchDto: CarSearchDto) {
    const cacheKey = `cars:search:${JSON.stringify(searchDto)}`;
    const cached = await this.cacheManager.get(cacheKey);
    if (cached) return cached;

    try {
      const results = await this.amadeusCarService.searchCars(searchDto);
      await this.cacheManager.set(cacheKey, results, this.CACHE_TTL);
      return results;
    } catch (error) {
      this.logger.error('Car search failed', error);
      throw new BadRequestException('Unable to search cars');
    }
  }

  async createBooking(userId: string, carData: any) {
    const booking = this.carBookingRepo.create({ userId, ...carData, status: 'pending' });
    return this.carBookingRepo.save(booking);
  }

  async getUserBookings(userId: string, page = 1, limit = 10) {
    const [bookings, total] = await this.carBookingRepo.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { bookings, total, page, limit };
  }

  async cancelBooking(id: string, userId: string) {
    const booking = await this.carBookingRepo.findOne({ where: { id, userId } });
    if (!booking) throw new BadRequestException('Booking not found');
    booking.status = 'cancelled';
    return this.carBookingRepo.save(booking);
  }
}
