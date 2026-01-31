import { Controller, Get, Post, Body, Param, Query, UseGuards, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { HotelsService } from './hotels.service';
import { HotelSearchDto, CreateHotelBookingDto } from './dto/hotel-search.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Hotels')
@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotelsService: HotelsService) {}

  @Post('search')
  @ApiOperation({ summary: 'Search for hotels' })
  async searchHotels(@Body() searchDto: HotelSearchDto) {
    return this.hotelsService.searchHotels(searchDto);
  }

  @Get(':hotelId/offers')
  @ApiOperation({ summary: 'Get hotel offers' })
  @ApiQuery({ name: 'checkIn', required: true })
  @ApiQuery({ name: 'checkOut', required: true })
  @ApiQuery({ name: 'adults', required: false })
  async getOffers(
    @Param('hotelId') hotelId: string,
    @Query('checkIn') checkIn: string,
    @Query('checkOut') checkOut: string,
    @Query('adults') adults = 1,
  ) {
    return this.hotelsService.getHotelOffers(hotelId, checkIn, checkOut, +adults);
  }

  @Post('book')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async createBooking(@CurrentUser() user: any, @Body() dto: CreateHotelBookingDto) {
    return this.hotelsService.createBooking(user.id, dto);
  }

  @Get('bookings')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async getBookings(@CurrentUser() user: any, @Query('page') page = 1, @Query('limit') limit = 10) {
    return this.hotelsService.getUserBookings(user.id, +page, +limit);
  }

  @Delete('bookings/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async cancelBooking(@CurrentUser() user: any, @Param('id') id: string) {
    return this.hotelsService.cancelBooking(id, user.id);
  }
}
