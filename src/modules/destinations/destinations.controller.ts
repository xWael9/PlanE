import { Controller, Get, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { DestinationsService } from './destinations.service';
import { SearchDestinationsDto } from './dto/destination.dto';

@ApiTags('Destinations')
@Controller('destinations')
export class DestinationsController {
  constructor(private readonly destinationsService: DestinationsService) {}

  @Get('search')
  @ApiOperation({ summary: 'Search destinations' })
  @ApiQuery({ name: 'query', required: false })
  @ApiQuery({ name: 'country', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'offset', required: false })
  searchDestinations(@Query() dto: SearchDestinationsDto) {
    return this.destinationsService.searchDestinations(dto);
  }

  @Get('popular')
  @ApiOperation({ summary: 'Get popular destinations' })
  @ApiQuery({ name: 'limit', required: false })
  getPopularDestinations(@Query('limit') limit?: number) {
    return this.destinationsService.getPopularDestinations(limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get destination by ID' })
  getDestinationById(@Param('id') id: string) {
    return this.destinationsService.getDestinationById(id);
  }

  @Get(':id/safety')
  @ApiOperation({ summary: 'Get destination safety information' })
  getSafetyInfo(@Param('id') id: string) {
    return this.destinationsService.getSafetyInfo(id);
  }

  @Get(':id/weather')
  @ApiOperation({ summary: 'Get destination weather information' })
  getDestinationWeather(@Param('id') id: string) {
    return this.destinationsService.getDestinationWeather(id);
  }

  @Get(':id/attractions')
  @ApiOperation({ summary: 'Get destination popular attractions' })
  getPopularAttractions(@Param('id') id: string) {
    return this.destinationsService.getPopularAttractions(id);
  }
}
