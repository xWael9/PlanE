import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TravelersService } from './travelers.service';
import { CreateTravelerDto, UpdateTravelerDto } from './dto/traveler.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Travelers')
@Controller('travelers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TravelersController {
  constructor(private readonly travelersService: TravelersService) {}

  @Post()
  @ApiOperation({ summary: 'Create traveler profile' })
  create(@CurrentUser() user: any, @Body() dto: CreateTravelerDto) {
    return this.travelersService.create(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all travelers' })
  findAll(@CurrentUser() user: any) {
    return this.travelersService.findAll(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get traveler by ID' })
  findOne(@CurrentUser() user: any, @Param('id') id: string) {
    return this.travelersService.findOne(id, user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update traveler' })
  update(@CurrentUser() user: any, @Param('id') id: string, @Body() dto: UpdateTravelerDto) {
    return this.travelersService.update(id, user.id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete traveler' })
  remove(@CurrentUser() user: any, @Param('id') id: string) {
    return this.travelersService.remove(id, user.id);
  }
}
