import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsDateString,
  IsOptional,
  IsInt,
  IsBoolean,
  Min,
  Max,
  IsEnum,
  IsArray,
  ValidateNested,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum CabinClass {
  ECONOMY = 'ECONOMY',
  PREMIUM_ECONOMY = 'PREMIUM_ECONOMY',
  BUSINESS = 'BUSINESS',
  FIRST = 'FIRST',
}

export class FlightSearchDto {
  @ApiProperty({ example: 'JFK', description: 'IATA airport code for origin' })
  @IsString()
  origin: string;

  @ApiProperty({ example: 'LAX', description: 'IATA airport code for destination' })
  @IsString()
  destination: string;

  @ApiProperty({ example: '2024-12-25', description: 'Departure date (YYYY-MM-DD)' })
  @IsDateString()
  departureDate: string;

  @ApiPropertyOptional({ example: '2024-12-30', description: 'Return date for round-trip' })
  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @ApiProperty({ example: 1, description: 'Number of adult passengers' })
  @IsInt()
  @Min(1)
  @Max(9)
  adults: number;

  @ApiPropertyOptional({ example: 0, description: 'Number of children (2-11 years)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(9)
  children?: number;

  @ApiPropertyOptional({ example: 0, description: 'Number of infants (under 2 years)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(9)
  infants?: number;

  @ApiPropertyOptional({ enum: CabinClass, description: 'Cabin class preference' })
  @IsOptional()
  @IsEnum(CabinClass)
  cabinClass?: CabinClass;

  @ApiPropertyOptional({ example: false, description: 'Only non-stop flights' })
  @IsOptional()
  @IsBoolean()
  nonStop?: boolean;

  @ApiPropertyOptional({ example: 'USD', description: 'Currency code (ISO 4217)' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional({ example: 50, description: 'Maximum number of results' })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(250)
  maxResults?: number;
}

export class FlightOfferPricingDto {
  @ApiProperty({ description: 'Array of flight offers to price' })
  @IsArray()
  flightOffers: any[];
}

export class TravelerDto {
  @ApiProperty({ example: '1', description: 'Traveler ID' })
  @IsString()
  id: string;

  @ApiProperty({ example: 'ADULT', enum: ['ADULT', 'CHILD', 'INFANT'] })
  @IsString()
  travelerType: string;

  @ApiProperty({
    example: { firstName: 'John', lastName: 'Doe' },
    description: 'Traveler name',
  })
  @IsObject()
  name: {
    firstName: string;
    lastName: string;
  };

  @ApiProperty({ example: 'MALE', enum: ['MALE', 'FEMALE'] })
  @IsString()
  gender: string;

  @ApiProperty({ example: '1990-01-01', description: 'Date of birth' })
  @IsDateString()
  dateOfBirth: string;

  @ApiPropertyOptional({
    example: { number: 'AB123456', expiryDate: '2030-12-31', issuanceCountry: 'US' },
  })
  @IsOptional()
  @IsObject()
  documents?: any[];

  @ApiProperty({
    example: { emailAddress: 'john@example.com', phones: [{ number: '+1234567890' }] },
  })
  @IsObject()
  contact: {
    emailAddress: string;
    phones: Array<{
      deviceType: string;
      countryCallingCode: string;
      number: string;
    }>;
  };
}

export class FlightOrderDto {
  @ApiProperty({ description: 'Flight offers to book' })
  @IsArray()
  flightOffers: any[];

  @ApiProperty({ type: [TravelerDto], description: 'Traveler information' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TravelerDto)
  travelers: TravelerDto[];

  @ApiPropertyOptional({ description: 'Remarks for the booking' })
  @IsOptional()
  @IsObject()
  remarks?: {
    general?: Array<{ subType: string; text: string }>;
  };

  @ApiPropertyOptional({ description: 'Ticketing agreement' })
  @IsOptional()
  @IsObject()
  ticketingAgreement?: {
    option: string;
    delay?: string;
  };

  @ApiProperty({ description: 'Contact information' })
  @IsArray()
  contacts: Array<{
    addresseeName: {
      firstName: string;
      lastName: string;
    };
    companyName?: string;
    purpose: string;
    phones: Array<{
      deviceType: string;
      countryCallingCode: string;
      number: string;
    }>;
    emailAddress: string;
    address?: {
      lines: string[];
      postalCode: string;
      cityName: string;
      countryCode: string;
    };
  }>;
}

export class SeatMapDto {
  @ApiProperty({ description: 'Flight offers to get seat maps for' })
  @IsArray()
  flightOffers: any[];
}

export class FlightStatusDto {
  @ApiProperty({ example: 'AA', description: 'Airline carrier code' })
  @IsString()
  carrierCode: string;

  @ApiProperty({ example: '100', description: 'Flight number' })
  @IsString()
  flightNumber: string;

  @ApiProperty({ example: '2024-12-25', description: 'Scheduled departure date' })
  @IsDateString()
  scheduledDepartureDate: string;
}
