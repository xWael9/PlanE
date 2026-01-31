import { Controller, Post, Get, Body, Param, Query, UseGuards, Headers, Req, RawBodyRequest } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto, RefundDto } from './dto/create-payment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Request } from 'express';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-intent')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create payment intent' })
  async createPaymentIntent(@CurrentUser() user: any, @Body() dto: CreatePaymentDto) {
    return this.paymentsService.createPaymentIntent(dto, user.id);
  }

  @Post('confirm/:intentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Confirm payment' })
  async confirmPayment(@Param('intentId') intentId: string) {
    return this.paymentsService.confirmPayment(intentId);
  }

  @Post('refund/:paymentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Process refund' })
  async processRefund(@Param('paymentId') paymentId: string, @Body() dto: RefundDto) {
    return this.paymentsService.processRefund(paymentId, dto.amount, dto.reason);
  }

  @Get('history')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get payment history' })
  async getHistory(@CurrentUser() user: any, @Query('page') page = 1, @Query('limit') limit = 10) {
    return this.paymentsService.getPaymentHistory(user.id, +page, +limit);
  }

  @Post('webhook')
  @ApiOperation({ summary: 'Stripe webhook endpoint' })
  async handleWebhook(@Req() req: RawBodyRequest<Request>, @Headers('stripe-signature') signature: string) {
    return this.paymentsService.handleWebhook(req.rawBody, signature);
  }
}
