# PlanE Implementation Guide

## Project Structure Overview

```
plane-backend/
├── src/
│   ├── modules/                      # Feature modules
│   │   ├── auth/                     # Authentication & JWT
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── strategies/           # Passport strategies
│   │   │   │   ├── jwt.strategy.ts
│   │   │   │   ├── local.strategy.ts
│   │   │   │   └── jwt-refresh.strategy.ts
│   │   │   ├── entities/
│   │   │   │   └── refresh-token.entity.ts
│   │   │   └── dto/
│   │   │       └── auth.dto.ts
│   │   │
│   │   ├── users/                    # User management
│   │   │   ├── users.module.ts
│   │   │   ├── users.service.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── entities/
│   │   │   │   └── user.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-user.dto.ts
│   │   │       └── update-user.dto.ts
│   │   │
│   │   ├── flights/                  # Flight operations
│   │   │   ├── flights.module.ts
│   │   │   ├── flights.service.ts
│   │   │   ├── flights.controller.ts
│   │   │   ├── entities/
│   │   │   │   ├── flight-booking.entity.ts
│   │   │   │   ├── flight-segment.entity.ts
│   │   │   │   └── flight-search.entity.ts
│   │   │   └── dto/
│   │   │       ├── flight-search.dto.ts
│   │   │       ├── flight-booking.dto.ts
│   │   │       └── flight-pricing.dto.ts
│   │   │
│   │   ├── hotels/                   # Hotel operations
│   │   │   ├── hotels.module.ts
│   │   │   ├── hotels.service.ts
│   │   │   ├── hotels.controller.ts
│   │   │   ├── entities/
│   │   │   │   ├── hotel-booking.entity.ts
│   │   │   │   └── hotel-search.entity.ts
│   │   │   └── dto/
│   │   │       ├── hotel-search.dto.ts
│   │   │       └── hotel-booking.dto.ts
│   │   │
│   │   ├── cars/                     # Car rental operations
│   │   │   ├── cars.module.ts
│   │   │   ├── cars.service.ts
│   │   │   ├── cars.controller.ts
│   │   │   ├── entities/
│   │   │   │   ├── car-booking.entity.ts
│   │   │   │   └── car-search.entity.ts
│   │   │   └── dto/
│   │   │       ├── car-search.dto.ts
│   │   │       └── car-booking.dto.ts
│   │   │
│   │   ├── bookings/                 # Unified booking management
│   │   │   ├── bookings.module.ts
│   │   │   ├── bookings.service.ts
│   │   │   ├── bookings.controller.ts
│   │   │   ├── entities/
│   │   │   │   ├── booking.entity.ts
│   │   │   │   └── booking-traveler.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-booking.dto.ts
│   │   │       └── update-booking.dto.ts
│   │   │
│   │   ├── payments/                 # Payment processing
│   │   │   ├── payments.module.ts
│   │   │   ├── payments.service.ts
│   │   │   ├── payments.controller.ts
│   │   │   ├── entities/
│   │   │   │   ├── payment.entity.ts
│   │   │   │   └── refund.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-payment.dto.ts
│   │   │       └── refund.dto.ts
│   │   │
│   │   ├── travelers/                # Traveler profiles
│   │   │   ├── travelers.module.ts
│   │   │   ├── travelers.service.ts
│   │   │   ├── travelers.controller.ts
│   │   │   ├── entities/
│   │   │   │   └── traveler.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-traveler.dto.ts
│   │   │       └── update-traveler.dto.ts
│   │   │
│   │   ├── destinations/             # Destination content
│   │   │   ├── destinations.module.ts
│   │   │   ├── destinations.service.ts
│   │   │   ├── destinations.controller.ts
│   │   │   ├── entities/
│   │   │   │   ├── destination.entity.ts
│   │   │   │   └── safety-information.entity.ts
│   │   │   └── dto/
│   │   │
│   │   ├── analytics/                # Analytics & insights
│   │   │   ├── analytics.module.ts
│   │   │   ├── analytics.service.ts
│   │   │   ├── analytics.controller.ts
│   │   │   └── entities/
│   │   │       ├── search-analytics.entity.ts
│   │   │       └── price-alert.entity.ts
│   │   │
│   │   └── notifications/            # Notifications
│   │       ├── notifications.module.ts
│   │       ├── notifications.service.ts
│   │       ├── notifications.controller.ts
│   │       └── entities/
│   │           └── notification.entity.ts
│   │
│   ├── integrations/                 # External API integrations
│   │   └── amadeus/
│   │       ├── amadeus.module.ts
│   │       ├── amadeus.service.ts
│   │       ├── services/
│   │       │   ├── amadeus-flight.service.ts
│   │       │   ├── amadeus-hotel.service.ts
│   │       │   ├── amadeus-car.service.ts
│   │       │   ├── amadeus-reference-data.service.ts
│   │       │   ├── amadeus-destination.service.ts
│   │       │   ├── amadeus-safety.service.ts
│   │       │   └── amadeus-analytics.service.ts
│   │       └── dto/
│   │           ├── flight.dto.ts
│   │           ├── hotel.dto.ts
│   │           └── car.dto.ts
│   │
│   ├── common/                       # Shared utilities
│   │   ├── decorators/
│   │   │   ├── roles.decorator.ts
│   │   │   ├── current-user.decorator.ts
│   │   │   └── public.decorator.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   ├── roles.guard.ts
│   │   │   └── throttler.guard.ts
│   │   ├── interceptors/
│   │   │   ├── logging.interceptor.ts
│   │   │   ├── transform.interceptor.ts
│   │   │   └── cache.interceptor.ts
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── pipes/
│   │   │   └── validation.pipe.ts
│   │   ├── middleware/
│   │   │   └── logger.middleware.ts
│   │   └── utils/
│   │       ├── date.utils.ts
│   │       ├── crypto.utils.ts
│   │       └── pagination.utils.ts
│   │
│   ├── config/                       # Configuration files
│   │   ├── typeorm.config.ts
│   │   ├── redis.config.ts
│   │   └── throttler.config.ts
│   │
│   ├── database/                     # Database related
│   │   ├── migrations/
│   │   │   └── 1700000000000-InitialMigration.ts
│   │   ├── seeds/
│   │   │   └── main.seed.ts
│   │   └── entities/                 # TypeORM entities (if not in modules)
│   │
│   ├── cache/                        # Redis caching utilities
│   │   ├── cache.service.ts
│   │   └── cache.keys.ts
│   │
│   ├── app.module.ts                 # Root module
│   └── main.ts                       # Application entry point
│
├── test/                             # Tests
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .env                              # Environment variables
├── .env.example                      # Environment template
├── package.json
├── tsconfig.json
├── nest-cli.json
├── docker-compose.yml                # Docker setup
├── Dockerfile
└── README.md
```

## Implementation Steps

### Phase 1: Project Setup (Week 1)

#### 1.1 Initialize NestJS Project
```bash
# Install NestJS CLI
npm i -g @nestjs/cli

# Create project
nest new plane-backend

# Navigate to project
cd plane-backend

# Install dependencies
npm install @nestjs/config @nestjs/typeorm @nestjs/jwt @nestjs/passport
npm install @nestjs/throttler @nestjs/cache-manager @nestjs/swagger
npm install typeorm pg bcrypt passport passport-jwt passport-local
npm install amadeus ioredis cache-manager-redis-store stripe
npm install class-validator class-transformer helmet

# Install dev dependencies
npm install -D @types/bcrypt @types/passport-jwt @types/passport-local
```

#### 1.2 Setup Environment Configuration
Create `.env` file:
```env
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=plane_db
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_SYNCHRONIZE=false

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRATION=1h
JWT_REFRESH_SECRET=your-refresh-secret-key
JWT_REFRESH_EXPIRATION=7d

# Amadeus
AMADEUS_API_KEY=your_api_key
AMADEUS_API_SECRET=your_api_secret
AMADEUS_ENVIRONMENT=test

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100

# CORS
CORS_ORIGIN=http://localhost:3000
```

#### 1.3 Setup Database
```bash
# Install PostgreSQL locally or use Docker
docker run --name plane-postgres \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=plane_db \
  -p 5432:5432 \
  -d postgres:14

# Install Redis
docker run --name plane-redis \
  -p 6379:6379 \
  -d redis:7
```

### Phase 2: Core Infrastructure (Week 1-2)

#### 2.1 Database Schema Implementation
1. Create TypeORM entities based on DATABASE_SCHEMA.md
2. Generate initial migration:
```bash
npm run typeorm migration:generate src/database/migrations/InitialMigration
```
3. Run migrations:
```bash
npm run migration:run
```

#### 2.2 Authentication Module
1. Implement User entity
2. Create Auth service with JWT
3. Implement Passport strategies (JWT, Local, Refresh)
4. Create Auth controller with endpoints
5. Add guards and decorators

#### 2.3 Common Utilities
1. Implement exception filters
2. Create interceptors (logging, transform)
3. Setup guards (JWT, Roles, Throttler)
4. Create custom decorators

### Phase 3: Amadeus Integration (Week 2-3)

#### 3.1 Base Amadeus Service
1. Initialize Amadeus client
2. Implement error handling
3. Create base service methods

#### 3.2 Flight Services
1. AmadeusFlightService:
   - Flight search
   - Flight pricing
   - Flight booking
   - Seat maps
   - Flight status
2. Create DTOs for all operations
3. Implement caching strategy

#### 3.3 Hotel Services
1. AmadeusHotelService:
   - Hotel search
   - Hotel offers
   - Hotel booking
   - Hotel details
2. Create DTOs
3. Implement caching

#### 3.4 Car Rental Services
1. AmadeusCarService:
   - Car search
   - Car booking
2. Create DTOs
3. Implement caching

#### 3.5 Reference Data Services
1. Airports, Airlines, Aircraft
2. Destinations
3. Safety information
4. Analytics

### Phase 4: Business Logic Modules (Week 3-4)

#### 4.1 Flights Module
1. FlightsController - API endpoints
2. FlightsService - Business logic
3. Integration with AmadeusFlightService
4. Database persistence
5. Error handling

#### 4.2 Hotels Module
1. HotelsController
2. HotelsService
3. Integration with AmadeusHotelService
4. Database persistence

#### 4.3 Cars Module
1. CarsController
2. CarsService
3. Integration with AmadeusCarService
4. Database persistence

#### 4.4 Bookings Module
1. Unified booking management
2. Booking lifecycle handling
3. Status management
4. Cancellation logic

### Phase 5: Payment Integration (Week 4)

#### 5.1 Payments Module
1. Stripe integration
2. Payment intent creation
3. Payment confirmation
4. Refund processing
5. Webhook handling

### Phase 6: User Features (Week 5)

#### 6.1 Users Module
1. User profile management
2. Preferences
3. Password management

#### 6.2 Travelers Module
1. Traveler profile CRUD
2. Frequent flyer programs
3. Special requirements

#### 6.3 Notifications Module
1. Email notifications
2. SMS notifications (optional)
3. Booking confirmations
4. Flight updates

### Phase 7: Analytics & Content (Week 5-6)

#### 7.1 Analytics Module
1. Search analytics
2. Price alerts
3. Popular routes
4. Insights dashboard

#### 7.2 Destinations Module
1. Destination content
2. Safety information
3. Travel advisories
4. Points of interest

### Phase 8: Testing (Week 6-7)

#### 8.1 Unit Tests
```typescript
// Example: flight.service.spec.ts
describe('FlightsService', () => {
  let service: FlightsService;
  let amadeusService: AmadeusFlightService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FlightsService,
        {
          provide: AmadeusFlightService,
          useValue: {
            searchFlights: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<FlightsService>(FlightsService);
    amadeusService = module.get<AmadeusFlightService>(AmadeusFlightService);
  });

  it('should search flights', async () => {
    const searchDto = {
      origin: 'JFK',
      destination: 'LAX',
      departureDate: '2024-12-25',
      adults: 1,
    };

    const expected = { data: [], meta: {} };
    jest.spyOn(amadeusService, 'searchFlights').mockResolvedValue(expected);

    const result = await service.searchFlights(searchDto);
    expect(result).toEqual(expected);
  });
});
```

#### 8.2 Integration Tests
Test database operations, API integrations

#### 8.3 E2E Tests
```typescript
// Example: auth.e2e-spec.ts
describe('Authentication (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/auth/register (POST)', () => {
    return request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'test@example.com',
        password: 'Password123!',
        firstName: 'Test',
        lastName: 'User',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.accessToken).toBeDefined();
        expect(res.body.user.email).toBe('test@example.com');
      });
  });
});
```

### Phase 9: Documentation (Week 7)

#### 9.1 Swagger/OpenAPI
Already implemented in controllers with decorators

#### 9.2 README and Guides
- API documentation
- Setup guide
- Development guide
- Deployment guide

### Phase 10: Deployment (Week 8)

#### 10.1 Docker Setup
```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
EXPOSE 3000
CMD ["node", "dist/main"]
```

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - postgres
      - redis

  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: plane_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DATABASE_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

#### 10.2 Production Checklist
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] SSL certificates installed
- [ ] CORS configured
- [ ] Rate limits configured
- [ ] Logging configured
- [ ] Monitoring setup (APM)
- [ ] Error tracking (Sentry)
- [ ] Backup strategy
- [ ] CI/CD pipeline
- [ ] Load balancing
- [ ] Auto-scaling configured

## Best Practices

### 1. Error Handling
```typescript
// Always use try-catch in services
async searchFlights(dto: FlightSearchDto) {
  try {
    const result = await this.amadeusService.searchFlights(dto);
    return result;
  } catch (error) {
    this.logger.error('Flight search failed', error);
    throw new BadRequestException('Unable to search flights');
  }
}
```

### 2. Caching Strategy
```typescript
// Cache expensive operations
async getAirports() {
  const cacheKey = 'airports:all';
  const cached = await this.cacheManager.get(cacheKey);
  
  if (cached) {
    return cached;
  }
  
  const data = await this.fetchAirports();
  await this.cacheManager.set(cacheKey, data, RedisTTL.AIRPORTS);
  return data;
}
```

### 3. Input Validation
```typescript
// Always use DTOs with validation
export class FlightSearchDto {
  @IsString()
  @Length(3, 3)
  origin: string;

  @IsString()
  @Length(3, 3)
  destination: string;

  @IsDateString()
  departureDate: string;
}
```

### 4. Database Transactions
```typescript
// Use transactions for multi-step operations
async createBooking(bookingDto: CreateBookingDto) {
  const queryRunner = this.connection.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const booking = await queryRunner.manager.save(Booking, bookingDto);
    const payment = await queryRunner.manager.save(Payment, paymentDto);
    
    await queryRunner.commitTransaction();
    return booking;
  } catch (error) {
    await queryRunner.rollbackTransaction();
    throw error;
  } finally {
    await queryRunner.release();
  }
}
```

### 5. Logging
```typescript
// Use structured logging
this.logger.log('Flight search initiated', {
  userId: user.id,
  origin: dto.origin,
  destination: dto.destination,
  timestamp: new Date().toISOString(),
});
```

## Performance Optimization

### 1. Database Indexing
Ensure all foreign keys and frequently queried columns have indexes

### 2. Query Optimization
Use TypeORM query builder for complex queries, avoid N+1 problems

### 3. Caching Layers
- Redis for API responses
- Database query result caching
- CDN for static assets

### 4. Rate Limiting
Implement per-user and per-IP rate limits

### 5. Connection Pooling
Configure appropriate database connection pool size

## Security Checklist

- [x] JWT authentication
- [x] Password hashing (bcrypt)
- [x] Input validation
- [x] SQL injection prevention (TypeORM)
- [x] XSS prevention
- [x] CSRF protection
- [x] Rate limiting
- [x] Helmet.js for HTTP headers
- [x] CORS configuration
- [ ] API key rotation
- [ ] Audit logging
- [ ] Secrets management

## Monitoring & Observability

### Metrics to Track
1. Request rate
2. Response time (p50, p95, p99)
3. Error rate
4. Cache hit ratio
5. Database query time
6. External API latency
7. Memory usage
8. CPU usage

### Logging Strategy
1. Application logs (Winston)
2. Access logs
3. Error logs with stack traces
4. Audit logs for critical operations
5. Performance logs for slow queries

### Alerting
1. High error rate
2. Slow response time
3. External API failures
4. Database connection issues
5. High memory/CPU usage

## Maintenance Tasks

### Daily
- Monitor error logs
- Check system health
- Review rate limit hits

### Weekly
- Review performance metrics
- Analyze slow queries
- Check cache hit ratios

### Monthly
- Database cleanup (soft-deleted records)
- Log rotation
- Security updates
- Dependency updates

### Quarterly
- Performance tuning
- Capacity planning
- Security audit
- Disaster recovery testing
