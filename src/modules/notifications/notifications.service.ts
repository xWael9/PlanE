import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification, NotificationType } from './entities/notification.entity';
import { CreateNotificationDto, SendBookingConfirmationDto, SendPriceAlertDto } from './dto/notification.dto';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepo: Repository<Notification>,
  ) {}

  async create(dto: CreateNotificationDto): Promise<Notification> {
    const notification = this.notificationRepo.create(dto);
    return this.notificationRepo.save(notification);
  }

  async getUserNotifications(
    userId: string,
    filters?: { page?: number; limit?: number; unreadOnly?: boolean },
  ) {
    const { page = 1, limit = 20, unreadOnly = false } = filters || {};
    const where: any = { userId };
    if (unreadOnly) {
      where.isRead = false;
    }

    const [notifications, total] = await this.notificationRepo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { notifications, total, page, limit };
  }

  async markAsRead(id: string, userId: string): Promise<Notification> {
    const notification = await this.notificationRepo.findOne({
      where: { id, userId },
    });

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    notification.isRead = true;
    return this.notificationRepo.save(notification);
  }

  async markAllAsRead(userId: string): Promise<{ updated: number }> {
    const result = await this.notificationRepo.update(
      { userId, isRead: false },
      { isRead: true },
    );

    return { updated: result.affected || 0 };
  }

  async getUnreadCount(userId: string): Promise<{ count: number }> {
    const count = await this.notificationRepo.count({
      where: { userId, isRead: false },
    });

    return { count };
  }

  async sendBookingConfirmation(dto: SendBookingConfirmationDto): Promise<Notification> {
    const notification = this.notificationRepo.create({
      userId: dto.userId,
      type: NotificationType.BOOKING_CONFIRMED,
      title: 'Booking Confirmed',
      message: `Your ${dto.bookingType} booking (${dto.bookingReference}) has been confirmed.`,
      data: {
        bookingReference: dto.bookingReference,
        bookingType: dto.bookingType,
        ...dto.bookingDetails,
      },
    });

    return this.notificationRepo.save(notification);
  }

  async sendPriceAlert(dto: SendPriceAlertDto): Promise<Notification> {
    const priceDrop = dto.originalPrice - dto.newPrice;
    const percentageDrop = ((priceDrop / dto.originalPrice) * 100).toFixed(0);

    const notification = this.notificationRepo.create({
      userId: dto.userId,
      type: NotificationType.PRICE_ALERT,
      title: 'Price Drop Alert',
      message: `Great news! The price for flights to ${dto.destination} dropped by ${percentageDrop}% (${dto.currency} ${priceDrop.toFixed(2)}).`,
      data: {
        destination: dto.destination,
        originalPrice: dto.originalPrice,
        newPrice: dto.newPrice,
        currency: dto.currency,
        priceDrop,
        percentageDrop,
        ...dto.flightDetails,
      },
    });

    return this.notificationRepo.save(notification);
  }

  async sendFlightUpdate(
    userId: string,
    flightNumber: string,
    updateType: 'delay' | 'gate_change' | 'cancellation',
    details: Record<string, any>,
  ): Promise<Notification> {
    let type: NotificationType;
    let title: string;
    let message: string;

    switch (updateType) {
      case 'delay':
        type = NotificationType.FLIGHT_DELAY;
        title = 'Flight Delay';
        message = `Flight ${flightNumber} has been delayed. New departure time: ${details.newDepartureTime}`;
        break;
      case 'gate_change':
        type = NotificationType.FLIGHT_GATE_CHANGE;
        title = 'Gate Change';
        message = `Flight ${flightNumber} gate has changed to ${details.newGate}`;
        break;
      case 'cancellation':
        type = NotificationType.FLIGHT_UPDATE;
        title = 'Flight Cancelled';
        message = `Flight ${flightNumber} has been cancelled. Please contact support for rebooking options.`;
        break;
    }

    const notification = this.notificationRepo.create({
      userId,
      type,
      title,
      message,
      data: { flightNumber, updateType, ...details },
    });

    return this.notificationRepo.save(notification);
  }

  async delete(id: string, userId: string): Promise<void> {
    const notification = await this.notificationRepo.findOne({
      where: { id, userId },
    });

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    await this.notificationRepo.remove(notification);
  }

  async deleteAll(userId: string): Promise<{ deleted: number }> {
    const result = await this.notificationRepo.delete({ userId });
    return { deleted: result.affected || 0 };
  }
}
