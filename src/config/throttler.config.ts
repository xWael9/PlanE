import { ConfigService } from '@nestjs/config';
import { ThrottlerModuleOptions } from '@nestjs/throttler';

export const throttlerConfig = (
  configService: ConfigService,
): ThrottlerModuleOptions => ({
  throttlers: [
    {
      name: 'default',
      ttl: configService.get('RATE_LIMIT_TTL') || 60000, // 1 minute
      limit: configService.get('RATE_LIMIT_MAX') || 100, // 100 requests
    },
    {
      name: 'search',
      ttl: 60000, // 1 minute
      limit: 30, // 30 searches per minute
    },
    {
      name: 'booking',
      ttl: 60000, // 1 minute
      limit: 10, // 10 bookings per minute
    },
    {
      name: 'payment',
      ttl: 60000, // 1 minute
      limit: 5, // 5 payment attempts per minute
    },
  ],
});

// Custom rate limits for specific endpoints
export const RateLimits = {
  // Authentication
  LOGIN: { ttl: 900000, limit: 5 }, // 5 attempts per 15 minutes
  REGISTER: { ttl: 3600000, limit: 3 }, // 3 attempts per hour
  PASSWORD_RESET: { ttl: 3600000, limit: 3 }, // 3 attempts per hour
  
  // Search operations
  FLIGHT_SEARCH: { ttl: 60000, limit: 30 }, // 30 per minute
  HOTEL_SEARCH: { ttl: 60000, limit: 30 }, // 30 per minute
  CAR_SEARCH: { ttl: 60000, limit: 20 }, // 20 per minute
  
  // Booking operations
  CREATE_BOOKING: { ttl: 60000, limit: 10 }, // 10 per minute
  MODIFY_BOOKING: { ttl: 60000, limit: 5 }, // 5 per minute
  CANCEL_BOOKING: { ttl: 60000, limit: 5 }, // 5 per minute
  
  // Payment operations
  PAYMENT_PROCESS: { ttl: 60000, limit: 5 }, // 5 per minute
  PAYMENT_VERIFY: { ttl: 60000, limit: 10 }, // 10 per minute
  
  // Profile operations
  UPDATE_PROFILE: { ttl: 300000, limit: 10 }, // 10 per 5 minutes
  
  // General API
  DEFAULT: { ttl: 60000, limit: 100 }, // 100 per minute
};
