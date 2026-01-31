import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { FlightsService } from './flights.service';
import { FlightSearchDto, FlightPricingDto, CreateFlightBookingDto } from './dto/flight-search.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Flights')
@Controller('flights')
export class FlightsController {
  constructor(private readonly flightsService: FlightsService) {}

  @Post('search')
  @ApiOperation({ summary: 'Search for flights' })
  async searchFlights(@Body() searchDto: FlightSearchDto) {
    return this.flightsService.searchFlights(searchDto);
  }

  @Post('price')
  @ApiOperation({ summary: 'Get flight pricing' })
  async getPrice(@Body() pricingDto: FlightPricingDto) {
    return this.flightsService.getFlightPrice(pricingDto);
  }

  @Post('book')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a flight booking' })
  async createBooking(@CurrentUser() user: any, @Body() bookingDto: CreateFlightBookingDto) {
    return this.flightsService.createBooking(user.id, bookingDto);
  }

  @Get('bookings')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user flight bookings' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async getBookings(
    @CurrentUser() user: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.flightsService.getUserBookings(user.id, +page, +limit);
  }

  @Get('bookings/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get booking details' })
  async getBooking(@CurrentUser() user: any, @Param('id') id: string) {
    return this.flightsService.getBookingById(id, user.id);
  }

  @Delete('bookings/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cancel a booking' })
  async cancelBooking(@CurrentUser() user: any, @Param('id') id: string) {
    return this.flightsService.cancelBooking(id, user.id);
  }
}
