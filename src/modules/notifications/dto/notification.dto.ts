import { IsString, IsEnum, IsObject, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NotificationType } from '../entities/notification.entity';

export class CreateNotificationDto {
  @ApiProperty()
  @IsUUID()
  userId: string;

  @ApiProperty({ enum: NotificationType })
  @IsEnum(NotificationType)
  type: NotificationType;

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsString()
  message: string;

  @ApiPropertyOptional()
  @IsObject()
  @IsOptional()
  data?: Record<string, any>;
}

export class SendBookingConfirmationDto {
  @ApiProperty()
  @IsUUID()
  userId: string;

  @ApiProperty()
  @IsString()
  bookingReference: string;

  @ApiProperty()
  @IsString()
  bookingType: string;

  @ApiPropertyOptional()
  @IsObject()
  @IsOptional()
  bookingDetails?: Record<string, any>;
}

export class SendPriceAlertDto {
  @ApiProperty()
  @IsUUID()
  userId: string;

  @ApiProperty()
  @IsString()
  destination: string;

  @ApiProperty()
  originalPrice: number;

  @ApiProperty()
  newPrice: number;

  @ApiProperty()
  @IsString()
  currency: string;

  @ApiPropertyOptional()
  @IsObject()
  @IsOptional()
  flightDetails?: Record<string, any>;
}
