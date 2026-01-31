import { IsString, IsDateString, IsInt, Min, Max, IsOptional, IsArray, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class HotelSearchDto {
  @ApiProperty({ example: 'PAR' })
  @IsString()
  cityCode: string;

  @ApiProperty({ example: '2024-12-25' })
  @IsDateString()
  checkInDate: string;

  @ApiProperty({ example: '2024-12-30' })
  @IsDateString()
  checkOutDate: string;

  @ApiPropertyOptional({ example: 2 })
  @IsInt()
  @Min(1)
  @Max(9)
  @IsOptional()
  adults?: number;

  @ApiPropertyOptional()
  @IsInt()
  @IsOptional()
  roomQuantity?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  radius?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  radiusUnit?: string;

  @ApiPropertyOptional()
  @IsArray()
  @IsOptional()
  amenities?: string[];

  @ApiPropertyOptional()
  @IsArray()
  @IsOptional()
  ratings?: number[];

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  currency?: string;
}

export class CreateHotelBookingDto {
  @ApiProperty()
  hotelOffer: any;

  @ApiProperty()
  guestInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
}
