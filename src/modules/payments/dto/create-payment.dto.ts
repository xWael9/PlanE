import { IsString, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePaymentDto {
  @ApiProperty({ example: 599.99 })
  @IsNumber()
  @Min(0.5)
  amount: number;

  @ApiProperty({ example: 'USD' })
  @IsString()
  currency: string;

  @ApiProperty()
  @IsUUID()
  bookingId: string;

  @ApiProperty({ example: 'flight' })
  @IsString()
  bookingType: string;
}

export class RefundDto {
  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  amount?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  reason?: string;
}
