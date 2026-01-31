import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Destination } from './entities/destination.entity';
import { SearchDestinationsDto } from './dto/destination.dto';

@Injectable()
export class DestinationsService {
  constructor(
    @InjectRepository(Destination)
    private readonly destinationRepo: Repository<Destination>,
  ) {}

  async searchDestinations(dto: SearchDestinationsDto) {
    const { query, country, limit = 20, offset = 0 } = dto;

    const queryBuilder = this.destinationRepo.createQueryBuilder('destination');

    if (query) {
      queryBuilder.andWhere(
        '(destination.name ILIKE :query OR destination.code ILIKE :query OR destination.country ILIKE :query)',
        { query: `%${query}%` },
      );
    }

    if (country) {
      queryBuilder.andWhere('destination.country ILIKE :country', { country: `%${country}%` });
    }

    const [destinations, total] = await queryBuilder
      .orderBy('destination.name', 'ASC')
      .skip(offset)
      .take(limit)
      .getManyAndCount();

    return {
      data: destinations,
      total,
      limit,
      offset,
    };
  }

  async getDestinationById(id: string) {
    const destination = await this.destinationRepo.findOne({ where: { id } });
    if (!destination) throw new NotFoundException('Destination not found');
    return destination;
  }

  async getDestinationByCode(code: string) {
    const destination = await this.destinationRepo.findOne({ where: { code } });
    if (!destination) throw new NotFoundException('Destination not found');
    return destination;
  }

  async getSafetyInfo(id: string) {
    const destination = await this.getDestinationById(id);
    return {
      destinationId: destination.id,
      name: destination.name,
      country: destination.country,
      safetyScore: destination.safetyScore,
      safetyInfo: destination.safetyInfo,
    };
  }

  async getPopularDestinations(limit: number = 10) {
    return this.destinationRepo.find({
      order: { safetyScore: 'DESC' },
      take: limit,
    });
  }

  async getDestinationWeather(id: string) {
    const destination = await this.getDestinationById(id);
    return {
      destinationId: destination.id,
      name: destination.name,
      weather: destination.weather,
    };
  }

  async getPopularAttractions(id: string) {
    const destination = await this.getDestinationById(id);
    return {
      destinationId: destination.id,
      name: destination.name,
      attractions: destination.popularAttractions,
    };
  }
}
