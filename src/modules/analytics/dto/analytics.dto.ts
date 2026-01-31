import { IsString, IsNumber, IsOptional, IsObject, IsEnum, IsBoolean, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class TrackSearchDto {
  @ApiProperty({ enum: ['flight', 'hotel', 'car', 'destination'] })
  @IsEnum(['flight', 'hotel', 'car', 'destination'])
  searchType: string;

  @ApiProperty()
  @IsObject()
  query: any;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  resultsCount?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  origin?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  destination?: string;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  departureDate?: string;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  returnDate?: string;
}

export class CreatePriceAlertDto {
  @ApiProperty({ enum: ['flight', 'hotel', 'car'] })
  @IsEnum(['flight', 'hotel', 'car'])
  type: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  origin?: string;

  @ApiProperty()
  @IsString()
  destination: string;

  @ApiProperty()
  @IsNumber()
  @Type(() => Number)
  targetPrice: number;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  departureDate?: string;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  returnDate?: string;

  @ApiPropertyOptional()
  @IsObject()
  @IsOptional()
  filters?: any;
}

export class UpdatePriceAlertDto extends PartialType(CreatePriceAlertDto) {
  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class SearchHistoryQueryDto {
  @ApiPropertyOptional({ enum: ['flight', 'hotel', 'car', 'destination'] })
  @IsEnum(['flight', 'hotel', 'car', 'destination'])
  @IsOptional()
  searchType?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  limit?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  offset?: number;
}

export class PopularRoutesQueryDto {
  @ApiPropertyOptional({ enum: ['flight', 'hotel', 'car'] })
  @IsEnum(['flight', 'hotel', 'car'])
  @IsOptional()
  type?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  limit?: number;
}
