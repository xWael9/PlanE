import { Controller, Get, Post, Body, Param, Query, UseGuards, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CarsService } from './cars.service';
import { CarSearchDto, CreateCarBookingDto } from './dto/car-search.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Cars')
@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post('search')
  @ApiOperation({ summary: 'Search for rental cars' })
  async searchCars(@Body() searchDto: CarSearchDto) {
    return this.carsService.searchCars(searchDto);
  }

  @Post('book')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a car rental booking' })
  async createBooking(@CurrentUser() user: any, @Body() dto: CreateCarBookingDto) {
    return this.carsService.createBooking(user.id, dto);
  }

  @Get('bookings')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user car rental bookings' })
  async getBookings(@CurrentUser() user: any, @Query('page') page = 1, @Query('limit') limit = 10) {
    return this.carsService.getUserBookings(user.id, +page, +limit);
  }

  @Delete('bookings/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cancel a car rental booking' })
  async cancelBooking(@CurrentUser() user: any, @Param('id') id: string) {
    return this.carsService.cancelBooking(id, user.id);
  }
}
