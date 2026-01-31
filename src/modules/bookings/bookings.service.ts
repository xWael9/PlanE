import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { CreateBookingDto, UpdateBookingDto } from './dto/booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
  ) {}

  async create(userId: string, dto: CreateBookingDto) {
    const booking = this.bookingRepo.create({
      ...dto,
      userId,
      bookingReference: this.generateBookingRef(),
      status: BookingStatus.PENDING,
    });
    return this.bookingRepo.save(booking);
  }

  async findAll(userId: string, filters?: { status?: string; type?: string; page?: number; limit?: number }) {
    const { status, type, page = 1, limit = 10 } = filters || {};
    const where: any = { userId };
    if (status) where.status = status;
    if (type) where.bookingType = type;

    const [bookings, total] = await this.bookingRepo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { bookings, total, page, limit };
  }

  async findOne(id: string, userId: string) {
    const booking = await this.bookingRepo.findOne({ where: { id, userId } });
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async findByReference(reference: string) {
    const booking = await this.bookingRepo.findOne({ where: { bookingReference: reference } });
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async update(id: string, userId: string, dto: UpdateBookingDto) {
    const booking = await this.findOne(id, userId);
    Object.assign(booking, dto);
    return this.bookingRepo.save(booking);
  }

  async cancel(id: string, userId: string) {
    const booking = await this.findOne(id, userId);
    if (booking.status === BookingStatus.CANCELLED) throw new BadRequestException('Already cancelled');
    if (booking.status === BookingStatus.COMPLETED) throw new BadRequestException('Cannot cancel completed booking');

    booking.status = BookingStatus.CANCELLED;
    return this.bookingRepo.save(booking);
  }

  async getUpcoming(userId: string) {
    return this.bookingRepo.find({
      where: { userId, status: BookingStatus.CONFIRMED },
      order: { startDate: 'ASC' },
      take: 5,
    });
  }

  async getStats(userId: string) {
    const total = await this.bookingRepo.count({ where: { userId } });
    const completed = await this.bookingRepo.count({ where: { userId, status: BookingStatus.COMPLETED } });
    const cancelled = await this.bookingRepo.count({ where: { userId, status: BookingStatus.CANCELLED } });
    const pending = await this.bookingRepo.count({ where: { userId, status: BookingStatus.PENDING } });
    return { total, completed, cancelled, pending };
  }

  private generateBookingRef(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let ref = 'PLE';
    for (let i = 0; i < 6; i++) {
      ref += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return ref;
  }
}
