import { IsString, IsDateString, IsInt, Min, Max, IsOptional, IsEnum, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class FlightSearchDto {
  @ApiProperty({ example: 'JFK' })
  @IsString()
  origin: string;

  @ApiProperty({ example: 'LAX' })
  @IsString()
  destination: string;

  @ApiProperty({ example: '2024-12-25' })
  @IsDateString()
  departureDate: string;

  @ApiPropertyOptional({ example: '2024-12-30' })
  @IsDateString()
  @IsOptional()
  returnDate?: string;

  @ApiProperty({ example: 1, minimum: 1, maximum: 9 })
  @IsInt()
  @Min(1)
  @Max(9)
  adults: number;

  @ApiPropertyOptional({ example: 0 })
  @IsInt()
  @Min(0)
  @IsOptional()
  children?: number;

  @ApiPropertyOptional({ example: 0 })
  @IsInt()
  @Min(0)
  @IsOptional()
  infants?: number;

  @ApiPropertyOptional({ enum: ['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'] })
  @IsEnum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'])
  @IsOptional()
  travelClass?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  currencyCode?: string;

  @ApiPropertyOptional()
  @IsInt()
  @IsOptional()
  maxResults?: number;

  @ApiPropertyOptional()
  @IsOptional()
  nonStop?: boolean;
}

export class FlightPricingDto {
  @ApiProperty()
  @IsArray()
  flightOffers: any[];
}

export class CreateFlightBookingDto {
  @ApiProperty()
  flightOffer: any;

  @ApiProperty()
  @IsArray()
  passengers: any[];

  @ApiProperty()
  contactInfo: {
    email: string;
    phone: string;
  };
}
