import { ConfigService } from '@nestjs/config';
import { CacheModuleOptions } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';

export const redisConfig = (
  configService: ConfigService,
): CacheModuleOptions => ({
  store: redisStore as any,
  host: configService.get('REDIS_HOST') || 'localhost',
  port: configService.get('REDIS_PORT') || 6379,
  password: configService.get('REDIS_PASSWORD'),
  db: configService.get('REDIS_DB') || 0,
  ttl: 300, // Default TTL: 5 minutes
  max: 1000, // Maximum number of items in cache
  isGlobal: true,
});

// Redis TTL configurations for different data types
export const RedisTTL = {
  // Flight data
  FLIGHT_SEARCH: 300, // 5 minutes
  FLIGHT_OFFERS: 300, // 5 minutes
  FLIGHT_PRICING: 180, // 3 minutes
  SEAT_MAPS: 600, // 10 minutes
  
  // Hotel data
  HOTEL_SEARCH: 600, // 10 minutes
  HOTEL_OFFERS: 600, // 10 minutes
  HOTEL_DETAILS: 3600, // 1 hour
  
  // Car rental
  CAR_SEARCH: 600, // 10 minutes
  CAR_OFFERS: 600, // 10 minutes
  
  // Reference data (rarely changes)
  AIRPORTS: 86400, // 24 hours
  AIRLINES: 86400, // 24 hours
  AIRCRAFT: 86400, // 24 hours
  CITIES: 86400, // 24 hours
  COUNTRIES: 86400, // 24 hours
  
  // Destination content
  DESTINATIONS: 3600, // 1 hour
  SAFETY_INFO: 1800, // 30 minutes
  POI: 3600, // 1 hour
  
  // User sessions
  SESSION: 3600, // 1 hour
  REFRESH_TOKEN: 604800, // 7 days
  
  // Rate limiting
  RATE_LIMIT: 60, // 1 minute
  
  // Analytics (aggregated data)
  ANALYTICS: 1800, // 30 minutes
};

// Redis key prefixes
export const RedisKeys = {
  FLIGHT_SEARCH: 'flight:search:',
  FLIGHT_OFFER: 'flight:offer:',
  FLIGHT_PRICING: 'flight:pricing:',
  HOTEL_SEARCH: 'hotel:search:',
  HOTEL_OFFER: 'hotel:offer:',
  CAR_SEARCH: 'car:search:',
  AIRPORT: 'airport:',
  AIRLINE: 'airline:',
  CITY: 'city:',
  USER_SESSION: 'session:',
  RATE_LIMIT: 'ratelimit:',
  BOOKING: 'booking:',
};
