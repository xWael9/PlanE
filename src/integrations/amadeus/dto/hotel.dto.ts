import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsDateString,
  IsOptional,
  IsInt,
  Min,
  Max,
  IsArray,
  IsNumber,
  IsEnum,
  ValidateNested,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum BoardType {
  ROOM_ONLY = 'ROOM_ONLY',
  BREAKFAST = 'BREAKFAST',
  HALF_BOARD = 'HALF_BOARD',
  FULL_BOARD = 'FULL_BOARD',
  ALL_INCLUSIVE = 'ALL_INCLUSIVE',
}

export class HotelSearchDto {
  @ApiPropertyOptional({ example: 'NYC', description: 'IATA city code' })
  @IsOptional()
  @IsString()
  cityCode?: string;

  @ApiProperty({ example: '2024-12-25', description: 'Check-in date' })
  @IsDateString()
  checkInDate: string;

  @ApiProperty({ example: '2024-12-30', description: 'Check-out date' })
  @IsDateString()
  checkOutDate: string;

  @ApiProperty({ example: 2, description: 'Number of adults' })
  @IsInt()
  @Min(1)
  @Max(9)
  adults: number;

  @ApiPropertyOptional({ example: 1, description: 'Number of rooms' })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(9)
  rooms?: number;

  @ApiPropertyOptional({ example: 5, description: 'Search radius in km' })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  radius?: number;

  @ApiPropertyOptional({ example: 'USD', description: 'Currency code' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional({ example: [4, 5], description: 'Hotel star ratings' })
  @IsOptional()
  @IsArray()
  ratings?: number[];

  @ApiPropertyOptional({
    example: ['WIFI', 'POOL', 'PARKING'],
    description: 'Required amenities',
  })
  @IsOptional()
  @IsArray()
  amenities?: string[];

  @ApiPropertyOptional({ example: '100-500', description: 'Price range' })
  @IsOptional()
  @IsString()
  priceRange?: string;

  @ApiPropertyOptional({
    enum: BoardType,
    description: 'Board type (meal plan)',
  })
  @IsOptional()
  @IsEnum(BoardType)
  boardType?: BoardType;
}

export class GuestDto {
  @ApiProperty({ example: 1, description: 'Guest ID' })
  @IsInt()
  id: number;

  @ApiProperty({
    example: { firstName: 'John', lastName: 'Doe' },
    description: 'Guest name',
  })
  @IsObject()
  name: {
    firstName: string;
    lastName: string;
  };

  @ApiProperty({
    example: { emailAddress: 'john@example.com', phone: '+1234567890' },
  })
  @IsObject()
  contact: {
    emailAddress: string;
    phone: string;
  };
}

export class PaymentDto {
  @ApiProperty({ example: 'creditCard', description: 'Payment method' })
  @IsString()
  method: string;

  @ApiProperty({
    example: {
      vendorCode: 'VI',
      cardNumber: '4111111111111111',
      expiryDate: '2025-12',
    },
  })
  @IsObject()
  card: {
    vendorCode: string;
    cardNumber: string;
    expiryDate: string;
  };
}

export class HotelBookingDto {
  @ApiProperty({ description: 'Hotel offer ID' })
  @IsString()
  offerId: string;

  @ApiProperty({ type: [GuestDto], description: 'Guest information' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => GuestDto)
  guests: GuestDto[];

  @ApiProperty({ type: [PaymentDto], description: 'Payment information' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PaymentDto)
  payments: PaymentDto[];

  @ApiProperty({ description: 'Room details from the offer' })
  @IsArray()
  rooms: any[];
}
