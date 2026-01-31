import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Payment } from './entities/payment.entity';
import { Refund } from './entities/refund.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import Stripe from 'stripe';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);
  private stripe: Stripe;

  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,
    @InjectRepository(Refund)
    private readonly refundRepo: Repository<Refund>,
    private readonly configService: ConfigService,
  ) {
    const stripeKey = this.configService.get<string>('STRIPE_SECRET_KEY');
    if (stripeKey) {
      this.stripe = new Stripe(stripeKey, { apiVersion: '2023-10-16' });
    }
  }

  async createPaymentIntent(dto: CreatePaymentDto, userId: string) {
    if (!this.stripe) throw new BadRequestException('Payment service not configured');

    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: Math.round(dto.amount * 100),
        currency: dto.currency.toLowerCase(),
        metadata: { userId, bookingId: dto.bookingId, bookingType: dto.bookingType },
      });

      const payment = this.paymentRepo.create({
        userId,
        bookingId: dto.bookingId,
        bookingType: dto.bookingType,
        amount: dto.amount,
        currency: dto.currency,
        stripePaymentIntentId: paymentIntent.id,
        status: 'pending',
      });
      await this.paymentRepo.save(payment);

      return { clientSecret: paymentIntent.client_secret, paymentId: payment.id };
    } catch (error) {
      this.logger.error('Payment intent creation failed', error);
      throw new BadRequestException('Unable to create payment');
    }
  }

  async confirmPayment(paymentIntentId: string) {
    const payment = await this.paymentRepo.findOne({ where: { stripePaymentIntentId: paymentIntentId } });
    if (!payment) throw new BadRequestException('Payment not found');

    const intent = await this.stripe.paymentIntents.retrieve(paymentIntentId);
    payment.status = intent.status === 'succeeded' ? 'completed' : intent.status;
    return this.paymentRepo.save(payment);
  }

  async processRefund(paymentId: string, amount?: number, reason?: string) {
    const payment = await this.paymentRepo.findOne({ where: { id: paymentId } });
    if (!payment) throw new BadRequestException('Payment not found');
    if (payment.status !== 'completed') throw new BadRequestException('Payment not completed');

    const refundAmount = amount || payment.amount;
    const stripeRefund = await this.stripe.refunds.create({
      payment_intent: payment.stripePaymentIntentId,
      amount: Math.round(refundAmount * 100),
    });

    const refund = this.refundRepo.create({
      paymentId: payment.id,
      amount: refundAmount,
      reason,
      stripeRefundId: stripeRefund.id,
      status: stripeRefund.status,
    });
    await this.refundRepo.save(refund);

    if (refundAmount >= payment.amount) {
      payment.status = 'refunded';
      await this.paymentRepo.save(payment);
    }

    return refund;
  }

  async getPaymentHistory(userId: string, page = 1, limit = 10) {
    const [payments, total] = await this.paymentRepo.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { payments, total, page, limit };
  }

  async handleWebhook(payload: Buffer, signature: string) {
    const webhookSecret = this.configService.get<string>('STRIPE_WEBHOOK_SECRET');
    const event = this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);

    switch (event.type) {
      case 'payment_intent.succeeded':
        await this.confirmPayment((event.data.object as Stripe.PaymentIntent).id);
        break;
      case 'payment_intent.payment_failed':
        const intent = event.data.object as Stripe.PaymentIntent;
        const payment = await this.paymentRepo.findOne({ where: { stripePaymentIntentId: intent.id } });
        if (payment) {
          payment.status = 'failed';
          await this.paymentRepo.save(payment);
        }
        break;
    }
    return { received: true };
  }
}
