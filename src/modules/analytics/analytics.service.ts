import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SearchAnalytics } from './entities/search-analytics.entity';
import { PriceAlert } from './entities/price-alert.entity';
import { TrackSearchDto, CreatePriceAlertDto, UpdatePriceAlertDto, SearchHistoryQueryDto, PopularRoutesQueryDto } from './dto/analytics.dto';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(SearchAnalytics)
    private readonly searchAnalyticsRepo: Repository<SearchAnalytics>,
    @InjectRepository(PriceAlert)
    private readonly priceAlertRepo: Repository<PriceAlert>,
  ) {}

  async trackSearch(userId: string | null, dto: TrackSearchDto, metadata?: { userAgent?: string; ipAddress?: string }) {
    const analytics = this.searchAnalyticsRepo.create({
      ...dto,
      userId,
      userAgent: metadata?.userAgent,
      ipAddress: metadata?.ipAddress,
    });
    return this.searchAnalyticsRepo.save(analytics);
  }

  async getUserSearchHistory(userId: string, query: SearchHistoryQueryDto) {
    const { searchType, limit = 20, offset = 0 } = query;

    const queryBuilder = this.searchAnalyticsRepo
      .createQueryBuilder('search')
      .where('search.userId = :userId', { userId });

    if (searchType) {
      queryBuilder.andWhere('search.searchType = :searchType', { searchType });
    }

    const [searches, total] = await queryBuilder
      .orderBy('search.timestamp', 'DESC')
      .skip(offset)
      .take(limit)
      .getManyAndCount();

    return {
      data: searches,
      total,
      limit,
      offset,
    };
  }

  async createPriceAlert(userId: string, dto: CreatePriceAlertDto) {
    const alert = this.priceAlertRepo.create({ ...dto, userId });
    return this.priceAlertRepo.save(alert);
  }

  async getUserPriceAlerts(userId: string) {
    return this.priceAlertRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async getPriceAlertById(id: string, userId: string) {
    const alert = await this.priceAlertRepo.findOne({ where: { id, userId } });
    if (!alert) throw new NotFoundException('Price alert not found');
    return alert;
  }

  async updatePriceAlert(id: string, userId: string, dto: UpdatePriceAlertDto) {
    const alert = await this.getPriceAlertById(id, userId);
    Object.assign(alert, dto);
    return this.priceAlertRepo.save(alert);
  }

  async deletePriceAlert(id: string, userId: string) {
    const alert = await this.getPriceAlertById(id, userId);
    await this.priceAlertRepo.remove(alert);
    return { message: 'Price alert deleted' };
  }

  async checkPriceAlerts() {
    const activeAlerts = await this.priceAlertRepo.find({
      where: { isActive: true },
      relations: ['user'],
    });

    const triggeredAlerts: PriceAlert[] = [];

    for (const alert of activeAlerts) {
      if (alert.currentPrice && alert.currentPrice <= alert.targetPrice) {
        triggeredAlerts.push(alert);
      }
    }

    return {
      totalActiveAlerts: activeAlerts.length,
      triggeredAlerts: triggeredAlerts.length,
      alerts: triggeredAlerts,
    };
  }

  async updateAlertCurrentPrice(alertId: string, currentPrice: number) {
    const alert = await this.priceAlertRepo.findOne({ where: { id: alertId } });
    if (!alert) throw new NotFoundException('Price alert not found');

    alert.currentPrice = currentPrice;
    return this.priceAlertRepo.save(alert);
  }

  async getPopularRoutes(query: PopularRoutesQueryDto) {
    const { type, limit = 10 } = query;

    const queryBuilder = this.searchAnalyticsRepo
      .createQueryBuilder('search')
      .select('search.origin', 'origin')
      .addSelect('search.destination', 'destination')
      .addSelect('search.searchType', 'type')
      .addSelect('COUNT(*)', 'searchCount')
      .where('search.origin IS NOT NULL')
      .andWhere('search.destination IS NOT NULL');

    if (type) {
      queryBuilder.andWhere('search.searchType = :type', { type });
    }

    const routes = await queryBuilder
      .groupBy('search.origin')
      .addGroupBy('search.destination')
      .addGroupBy('search.searchType')
      .orderBy('COUNT(*)', 'DESC')
      .limit(limit)
      .getRawMany();

    return routes;
  }

  async getSearchStats(userId?: string) {
    const queryBuilder = this.searchAnalyticsRepo.createQueryBuilder('search');

    if (userId) {
      queryBuilder.where('search.userId = :userId', { userId });
    }

    const totalSearches = await queryBuilder.getCount();

    const searchesByType = await this.searchAnalyticsRepo
      .createQueryBuilder('search')
      .select('search.searchType', 'type')
      .addSelect('COUNT(*)', 'count')
      .groupBy('search.searchType')
      .getRawMany();

    return {
      totalSearches,
      searchesByType,
    };
  }
}
