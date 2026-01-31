import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';

// Configuration
import { typeOrmConfig } from './config/typeorm.config';
import { redisConfig } from './config/redis.config';
import { throttlerConfig } from './config/throttler.config';

// Modules
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { FlightsModule } from './modules/flights/flights.module';
import { HotelsModule } from './modules/hotels/hotels.module';
import { CarsModule } from './modules/cars/cars.module';
import { BookingsModule } from './modules/bookings/bookings.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { TravelersModule } from './modules/travelers/travelers.module';
import { DestinationsModule } from './modules/destinations/destinations.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { NotificationsModule } from './modules/notifications/notifications.module';

// Integrations
import { AmadeusModule } from './integrations/amadeus/amadeus.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: typeOrmConfig,
      inject: [ConfigService],
    }),

    // Redis Cache
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      useFactory: redisConfig,
      inject: [ConfigService],
    }),

    // Rate Limiting
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: throttlerConfig,
      inject: [ConfigService],
    }),

    // Feature Modules
    AuthModule,
    UsersModule,
    FlightsModule,
    HotelsModule,
    CarsModule,
    BookingsModule,
    PaymentsModule,
    TravelersModule,
    DestinationsModule,
    AnalyticsModule,
    NotificationsModule,

    // Integration Modules
    AmadeusModule,
  ],
})
export class AppModule {}
