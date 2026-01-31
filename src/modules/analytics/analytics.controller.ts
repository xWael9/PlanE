import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req, Headers } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { TrackSearchDto, CreatePriceAlertDto, UpdatePriceAlertDto, SearchHistoryQueryDto, PopularRoutesQueryDto } from './dto/analytics.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Request } from 'express';

@ApiTags('Analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('track')
  @ApiOperation({ summary: 'Track a search event' })
  trackSearch(
    @Body() dto: TrackSearchDto,
    @Req() req: Request,
    @Headers('user-agent') userAgent?: string,
  ) {
    const userId = (req as any).user?.id || null;
    const ipAddress = req.ip || req.socket?.remoteAddress;
    return this.analyticsService.trackSearch(userId, dto, { userAgent, ipAddress });
  }

  @Get('history')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user search history' })
  @ApiQuery({ name: 'searchType', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'offset', required: false })
  getUserSearchHistory(@CurrentUser() user: any, @Query() query: SearchHistoryQueryDto) {
    return this.analyticsService.getUserSearchHistory(user.id, query);
  }

  @Post('alerts')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a price alert' })
  createPriceAlert(@CurrentUser() user: any, @Body() dto: CreatePriceAlertDto) {
    return this.analyticsService.createPriceAlert(user.id, dto);
  }

  @Get('alerts')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user price alerts' })
  getUserPriceAlerts(@CurrentUser() user: any) {
    return this.analyticsService.getUserPriceAlerts(user.id);
  }

  @Get('alerts/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get price alert by ID' })
  getPriceAlertById(@CurrentUser() user: any, @Param('id') id: string) {
    return this.analyticsService.getPriceAlertById(id, user.id);
  }

  @Patch('alerts/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a price alert' })
  updatePriceAlert(@CurrentUser() user: any, @Param('id') id: string, @Body() dto: UpdatePriceAlertDto) {
    return this.analyticsService.updatePriceAlert(id, user.id, dto);
  }

  @Delete('alerts/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a price alert' })
  deletePriceAlert(@CurrentUser() user: any, @Param('id') id: string) {
    return this.analyticsService.deletePriceAlert(id, user.id);
  }

  @Get('popular-routes')
  @ApiOperation({ summary: 'Get popular routes' })
  @ApiQuery({ name: 'type', required: false, enum: ['flight', 'hotel', 'car'] })
  @ApiQuery({ name: 'limit', required: false })
  getPopularRoutes(@Query() query: PopularRoutesQueryDto) {
    return this.analyticsService.getPopularRoutes(query);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get search statistics' })
  getSearchStats(@CurrentUser() user: any) {
    return this.analyticsService.getSearchStats(user.id);
  }
}
