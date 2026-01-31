import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Traveler } from './entities/traveler.entity';
import { CreateTravelerDto, UpdateTravelerDto } from './dto/traveler.dto';

@Injectable()
export class TravelersService {
  constructor(
    @InjectRepository(Traveler)
    private readonly travelerRepo: Repository<Traveler>,
  ) {}

  async create(userId: string, dto: CreateTravelerDto) {
    const traveler = this.travelerRepo.create({ ...dto, userId });
    return this.travelerRepo.save(traveler);
  }

  async findAll(userId: string) {
    return this.travelerRepo.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string, userId: string) {
    const traveler = await this.travelerRepo.findOne({ where: { id, userId } });
    if (!traveler) throw new NotFoundException('Traveler not found');
    return traveler;
  }

  async update(id: string, userId: string, dto: UpdateTravelerDto) {
    const traveler = await this.findOne(id, userId);
    Object.assign(traveler, dto);
    return this.travelerRepo.save(traveler);
  }

  async remove(id: string, userId: string) {
    const traveler = await this.findOne(id, userId);
    await this.travelerRepo.remove(traveler);
    return { message: 'Traveler deleted' };
  }
}
