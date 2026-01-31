import { IsString, IsDateString, IsInt, Min, Max, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CarSearchDto {
  @ApiProperty({ example: 'CDG' })
  @IsString()
  pickupLocation: string;

  @ApiPropertyOptional({ example: 'ORY' })
  @IsString()
  @IsOptional()
  dropoffLocation?: string;

  @ApiProperty({ example: '2024-12-25T10:00:00' })
  @IsDateString()
  pickupDate: string;

  @ApiProperty({ example: '2024-12-30T10:00:00' })
  @IsDateString()
  dropoffDate: string;

  @ApiPropertyOptional({ example: 30 })
  @IsInt()
  @Min(18)
  @Max(99)
  @IsOptional()
  driverAge?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  currency?: string;
}

export class CreateCarBookingDto {
  @ApiProperty()
  carOffer: any;

  @ApiProperty()
  driverInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    licenseNumber: string;
  };
}
