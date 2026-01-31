import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { CreateBookingDto, UpdateBookingDto } from './dto/booking.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Bookings')
@Controller('bookings')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a booking' })
  create(@CurrentUser() user: any, @Body() dto: CreateBookingDto) {
    return this.bookingsService.create(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all bookings' })
  @ApiQuery({ name: 'status', required: false })
  @ApiQuery({ name: 'type', required: false })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  findAll(
    @CurrentUser() user: any,
    @Query('status') status?: string,
    @Query('type') type?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.bookingsService.findAll(user.id, { status, type, page: +page, limit: +limit });
  }

  @Get('upcoming')
  @ApiOperation({ summary: 'Get upcoming bookings' })
  getUpcoming(@CurrentUser() user: any) {
    return this.bookingsService.getUpcoming(user.id);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get booking statistics' })
  getStats(@CurrentUser() user: any) {
    return this.bookingsService.getStats(user.id);
  }

  @Get('reference/:ref')
  @ApiOperation({ summary: 'Get booking by reference' })
  findByReference(@Param('ref') ref: string) {
    return this.bookingsService.findByReference(ref);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking by ID' })
  findOne(@CurrentUser() user: any, @Param('id') id: string) {
    return this.bookingsService.findOne(id, user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update booking' })
  update(@CurrentUser() user: any, @Param('id') id: string, @Body() dto: UpdateBookingDto) {
    return this.bookingsService.update(id, user.id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Cancel booking' })
  cancel(@CurrentUser() user: any, @Param('id') id: string) {
    return this.bookingsService.cancel(id, user.id);
  }
}
