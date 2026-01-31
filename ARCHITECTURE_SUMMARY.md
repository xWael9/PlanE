# PlanE Backend Architecture - Complete Summary

## Project Overview

**PlanE** is a comprehensive travel booking platform backend built with NestJS, integrating with Amadeus Travel API to provide flight, hotel, and car rental services.

## Technology Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | NestJS 10.x | Backend framework |
| **Language** | TypeScript 5.x | Type-safe development |
| **Database** | PostgreSQL 14+ | Primary data storage |
| **Cache** | Redis 7+ | Session & data caching |
| **ORM** | TypeORM 0.3.x | Database abstraction |
| **Authentication** | JWT + Passport | User authentication |
| **API Integration** | Amadeus SDK | Travel data provider |
| **Payments** | Stripe | Payment processing |
| **Documentation** | Swagger/OpenAPI | API documentation |
| **Rate Limiting** | @nestjs/throttler | Request throttling |
| **Validation** | class-validator | Input validation |

## Architecture Layers

### 1. Presentation Layer
- **Controllers**: Handle HTTP requests/responses
- **DTOs**: Data Transfer Objects with validation
- **Guards**: Authentication & authorization
- **Interceptors**: Request/response transformation
- **Filters**: Error handling

### 2. Application Layer
- **Services**: Business logic implementation
- **Use Cases**: Application-specific operations
- **Interfaces**: Service contracts

### 3. Domain Layer
- **Entities**: TypeORM database entities
- **Value Objects**: Domain-specific objects
- **Domain Events**: Business events

### 4. Infrastructure Layer
- **Database**: PostgreSQL with TypeORM
- **Cache**: Redis for performance
- **External APIs**: Amadeus integration
- **File Storage**: AWS S3 (optional)
- **Email/SMS**: Notification services

## Module Structure

### Core Modules

#### 1. Authentication Module (`src/modules/auth/`)
**Purpose**: User authentication and authorization

**Features**:
- User registration with email/password
- JWT-based authentication
- Refresh token mechanism
- Password reset functionality
- Role-based access control

**Endpoints**:
- `POST /auth/register` - Register new user
- `POST /auth/login` - Authenticate user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user
- `POST /auth/password/request-reset` - Request password reset
- `POST /auth/password/reset` - Reset password

**Key Files**:
```
auth/
├── auth.module.ts
├── auth.service.ts
├── auth.controller.ts
├── strategies/
│   ├── jwt.strategy.ts
│   ├── local.strategy.ts
│   └── jwt-refresh.strategy.ts
├── entities/
│   └── refresh-token.entity.ts
└── dto/
    └── auth.dto.ts
```

#### 2. Users Module (`src/modules/users/`)
**Purpose**: User profile management

**Features**:
- User CRUD operations
- Profile management
- Preferences storage
- Account status management

**Endpoints**:
- `GET /users/me` - Get current user profile
- `PATCH /users/me` - Update current user
- `DELETE /users/me` - Delete account
- `GET /users/:id` - Get user by ID (admin)

#### 3. Flights Module (`src/modules/flights/`)
**Purpose**: Flight search, booking, and management

**Features**:
- Flight search with multiple criteria
- Flight pricing and availability
- Seat map retrieval
- Flight booking creation
- Order management (retrieve, cancel, modify)
- Flight status tracking
- Branded fare comparison

**Endpoints**:
- `POST /flights/search` - Search flights
- `POST /flights/price` - Price flight offers
- `POST /flights/seatmaps` - Get seat maps
- `POST /flights/book` - Create booking
- `GET /flights/orders/:orderId` - Get order details
- `DELETE /flights/orders/:orderId` - Cancel order
- `GET /flights/status/:carrierCode/:flightNumber` - Flight status

**Database Tables**:
- `flight_searches` - Search history
- `flight_bookings` - Booking records
- `flight_segments` - Flight segment details

#### 4. Hotels Module (`src/modules/hotels/`)
**Purpose**: Hotel search and reservation

**Features**:
- Hotel search by city/location
- Hotel offers and availability
- Hotel details and amenities
- Room booking
- Hotel ratings and reviews

**Endpoints**:
- `POST /hotels/search` - Search hotels
- `GET /hotels/:hotelId/offers` - Get hotel offers
- `GET /hotels/:hotelId/details` - Get hotel details
- `POST /hotels/book` - Book hotel

**Database Tables**:
- `hotel_searches` - Search history
- `hotel_bookings` - Reservation records

#### 5. Cars Module (`src/modules/cars/`)
**Purpose**: Car rental services

**Features**:
- Car rental search
- Vehicle availability
- Rental booking
- Extras and insurance

**Endpoints**:
- `POST /cars/search` - Search car rentals
- `POST /cars/book` - Book car rental

**Database Tables**:
- `car_searches` - Search history
- `car_bookings` - Rental records

#### 6. Bookings Module (`src/modules/bookings/`)
**Purpose**: Unified booking management

**Features**:
- Cross-product booking management
- Booking status tracking
- Cancellation handling
- Booking history
- Multi-traveler support

**Endpoints**:
- `GET /bookings` - List all bookings (paginated)
- `GET /bookings/:reference` - Get booking details
- `PATCH /bookings/:reference` - Modify booking
- `DELETE /bookings/:reference/cancel` - Cancel booking

**Database Tables**:
- `bookings` - Master booking records
- `booking_travelers` - Traveler associations

#### 7. Payments Module (`src/modules/payments/`)
**Purpose**: Payment processing with Stripe

**Features**:
- Payment intent creation
- Payment confirmation
- Refund processing
- Payment status tracking
- Webhook handling

**Endpoints**:
- `POST /payments/intent` - Create payment intent
- `POST /payments/confirm` - Confirm payment
- `GET /payments/:paymentId` - Get payment details
- `POST /payments/:paymentId/refund` - Request refund

**Database Tables**:
- `payments` - Payment records
- `refunds` - Refund transactions

#### 8. Travelers Module (`src/modules/travelers/`)
**Purpose**: Traveler profile management

**Features**:
- Multiple traveler profiles per user
- Passport and document storage
- Frequent flyer programs
- Meal and seat preferences
- Special assistance requirements

**Endpoints**:
- `GET /travelers` - List all travelers
- `POST /travelers` - Create traveler profile
- `GET /travelers/:id` - Get traveler details
- `PATCH /travelers/:id` - Update traveler
- `DELETE /travelers/:id` - Delete traveler

**Database Tables**:
- `travelers` - Traveler profiles

#### 9. Destinations Module (`src/modules/destinations/`)
**Purpose**: Destination content and travel information

**Features**:
- Destination guides
- Safety information
- Travel advisories
- Visa requirements
- Points of interest

**Endpoints**:
- `GET /destinations` - List destinations
- `GET /destinations/:cityCode` - Get destination details
- `GET /destinations/:cityCode/safety` - Safety information

**Database Tables**:
- `destinations` - Destination content
- `safety_information` - Safety data

#### 10. Analytics Module (`src/modules/analytics/`)
**Purpose**: Analytics and insights

**Features**:
- Search analytics
- Price trends
- Popular routes
- Booking insights
- Price alerts

**Endpoints**:
- `GET /analytics/flight-trends` - Flight price trends
- `GET /analytics/popular-routes` - Popular routes
- `GET /analytics/search-insights` - Search insights (admin)

**Database Tables**:
- `search_analytics` - Search tracking
- `price_alerts` - Price alert subscriptions

### Integration Modules

#### Amadeus Integration (`src/integrations/amadeus/`)
**Purpose**: Wrapper for Amadeus Travel API

**Services**:
1. **AmadeusFlightService**
   - Flight search
   - Flight pricing
   - Flight booking
   - Seat maps
   - Flight status
   - Delay predictions

2. **AmadeusHotelService**
   - Hotel search
   - Hotel offers
   - Hotel booking
   - Hotel ratings

3. **AmadeusCarService**
   - Car search
   - Car booking

4. **AmadeusReferenceDataService**
   - Airports
   - Airlines
   - Aircraft
   - Cities

5. **AmadeusDestinationService**
   - Destination content
   - Points of interest

6. **AmadeusSafetyService**
   - Travel advisories
   - Safety ratings

7. **AmadeusAnalyticsService**
   - Flight price analysis
   - Travel insights

**Key Features**:
- Centralized error handling
- Redis caching integration
- Rate limiting compliance
- Response transformation

## Database Schema

### Core Tables

#### Users & Authentication
- `users` - User accounts
- `refresh_tokens` - JWT refresh tokens

#### Travelers
- `travelers` - Traveler profiles

#### Bookings
- `bookings` - Master booking records
- `booking_travelers` - Booking-traveler associations
- `flight_bookings` - Flight booking details
- `flight_segments` - Flight segments
- `hotel_bookings` - Hotel reservations
- `car_bookings` - Car rentals

#### Payments
- `payments` - Payment transactions
- `refunds` - Refund records

#### Reference Data
- `airports` - Airport information
- `airlines` - Airline data
- `aircraft` - Aircraft types

#### Content
- `destinations` - Destination guides
- `safety_information` - Travel safety data

#### Analytics
- `search_analytics` - Search tracking
- `price_alerts` - Price monitoring
- `audit_logs` - System audit trail
- `notifications` - User notifications

### Indexing Strategy

**Primary Indexes**:
- All primary keys (UUID)
- Foreign keys
- Unique constraints (email, booking_reference)

**Performance Indexes**:
- `users.email` - Login queries
- `users.status` - Active user filtering
- `bookings.user_id` - User's bookings
- `bookings.booking_reference` - Booking lookup
- `bookings.created_at` - Recent bookings
- `flight_bookings.departure_datetime` - Upcoming flights
- `flight_segments.carrier_code, flight_number` - Flight lookup

## Caching Strategy

### Redis Cache Layers

| Data Type | TTL | Key Pattern | Invalidation |
|-----------|-----|-------------|--------------|
| Flight Search | 5 min | `flight:search:{params}` | New booking |
| Flight Offers | 5 min | `flight:offer:{id}` | Price change |
| Hotel Search | 10 min | `hotel:search:{params}` | New booking |
| Hotel Details | 1 hour | `hotel:details:{id}` | Manual |
| Airports | 24 hours | `airport:{code}` | Manual |
| Airlines | 24 hours | `airline:{code}` | Manual |
| User Session | 1 hour | `session:{userId}` | Logout |

### Cache Invalidation Rules

1. **On Booking**: Clear related search caches
2. **On Price Change**: Clear specific offer cache
3. **On Logout**: Clear user session
4. **Manual**: Reference data updates

### Cache-Aside Pattern

```typescript
async getData(key: string) {
  // Check cache
  const cached = await cache.get(key);
  if (cached) return cached;
  
  // Fetch from source
  const data = await source.fetch();
  
  // Store in cache
  await cache.set(key, data, ttl);
  
  return data;
}
```

## API Design

### RESTful Principles

- **Resources**: Nouns in URLs (`/flights`, `/hotels`)
- **HTTP Methods**: GET, POST, PATCH, DELETE
- **Status Codes**: Proper HTTP status codes
- **Versioning**: URI versioning (`/api/v1`)

### Response Format

**Success Response**:
```json
{
  "data": {...},
  "meta": {
    "timestamp": "2024-12-20T10:00:00Z",
    "requestId": "uuid",
    "page": 1,
    "limit": 20,
    "total": 100
  }
}
```

**Error Response**:
```json
{
  "statusCode": 400,
  "message": "Invalid request",
  "error": "Bad Request",
  "errors": [
    {
      "field": "origin",
      "message": "Invalid IATA code"
    }
  ],
  "timestamp": "2024-12-20T10:00:00Z",
  "path": "/api/v1/flights/search"
}
```

## Security

### Authentication
- **JWT Tokens**: Access token (1h) + Refresh token (7d)
- **Password Hashing**: bcrypt with salt rounds
- **Token Storage**: Refresh tokens in database

### Authorization
- **Role-Based**: customer, agent, admin
- **Guards**: JWT validation on protected routes
- **Decorators**: `@Roles()`, `@CurrentUser()`

### Input Validation
- **class-validator**: DTO validation
- **class-transformer**: Type transformation
- **Whitelist**: Strip unknown properties

### Security Headers
- **Helmet.js**: Security headers
- **CORS**: Configured origins
- **Rate Limiting**: Per-user and per-IP

### Data Protection
- **SQL Injection**: TypeORM parameterization
- **XSS**: Input sanitization
- **CSRF**: Token validation
- **Sensitive Data**: Excluded from logs/responses

## Rate Limiting

### Endpoint-Specific Limits

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/auth/login` | 5 | 15 min |
| `/auth/register` | 3 | 1 hour |
| `/flights/search` | 30 | 1 min |
| `/hotels/search` | 30 | 1 min |
| `/flights/book` | 10 | 1 min |
| `/payments/*` | 5 | 1 min |
| General API | 100 | 1 min |

### Implementation
- **@nestjs/throttler**: Rate limiting
- **Redis Storage**: Distributed rate limiting
- **Response Headers**: `X-RateLimit-*`

## Error Handling

### Error Hierarchy

1. **Validation Errors** (400)
   - Invalid input
   - Missing required fields

2. **Authentication Errors** (401)
   - Invalid credentials
   - Expired token

3. **Authorization Errors** (403)
   - Insufficient permissions

4. **Not Found** (404)
   - Resource not found

5. **Business Logic** (422)
   - Booking unavailable
   - Payment failed

6. **External Service** (502/503)
   - Amadeus API error
   - Timeout

### Global Exception Filter

- Catches all exceptions
- Logs errors with context
- Returns standardized format
- Sanitizes sensitive data

## Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| Response Time (Cached) | < 200ms | p95 |
| Response Time (Uncached) | < 2s | p95 |
| Database Query | < 100ms | p95 |
| Cache Hit Ratio | > 80% | Average |
| Availability | 99.9% | Monthly |
| Error Rate | < 0.1% | Daily |

## Deployment

### Docker Setup

**Multi-stage Build**:
1. Development: Hot reload, all deps
2. Builder: Compile TypeScript
3. Production: Minimal image, prod deps

**Services**:
- `app`: NestJS application
- `postgres`: PostgreSQL database
- `redis`: Redis cache
- `pgadmin`: Database management (optional)
- `redis-commander`: Redis management (optional)

### Environment Variables

See `.env.example` for complete list

**Critical**:
- `DATABASE_*`: PostgreSQL connection
- `REDIS_*`: Redis connection
- `JWT_SECRET`: Token signing key
- `AMADEUS_API_*`: API credentials
- `STRIPE_*`: Payment keys

### Health Checks

- **Application**: `GET /health`
- **Database**: Connection pool status
- **Redis**: Ping command
- **Docker**: Built-in healthchecks

## Monitoring & Observability

### Metrics
- Request rate
- Response time (p50, p95, p99)
- Error rate
- Cache hit ratio
- Database connections
- External API latency

### Logging
- **Winston**: Structured logging
- **Log Levels**: error, warn, info, debug
- **Request Logging**: All API calls
- **Error Logging**: Stack traces
- **Audit Logging**: Critical operations

### Tracing
- Request ID propagation
- Correlation IDs
- External API tracking

## Testing Strategy

### Unit Tests
- Service logic
- Utility functions
- DTOs and entities

### Integration Tests
- Database operations
- Cache operations
- External API integration

### E2E Tests
- Complete user flows
- Authentication
- Booking process
- Payment flow

### Test Coverage Target
- **Overall**: > 80%
- **Services**: > 90%
- **Controllers**: > 70%

## Scalability Considerations

### Horizontal Scaling
- Stateless application design
- Load balancer ready
- Shared cache (Redis)
- Database connection pooling

### Vertical Scaling
- Optimized queries
- Efficient caching
- Connection pooling
- Resource limits

### Database Scaling
- Read replicas for queries
- Connection pooling
- Query optimization
- Proper indexing

### Cache Scaling
- Redis Cluster support
- Cache warming
- Intelligent TTLs

## Amadeus API Integration

### Supported Features

1. **Flight Shopping & Pricing**
   - Search flights
   - Price offers
   - Branded fares
   - Flight dates

2. **Flight Booking**
   - Create orders
   - Retrieve orders
   - Cancel orders

3. **Seat & Ancillaries**
   - Seat maps
   - Baggage allowance
   - Special services

4. **Reference Data**
   - Airports
   - Airlines
   - Aircraft

5. **Flight Status**
   - Real-time status
   - Delay predictions

6. **Hotel Shopping**
   - Search hotels
   - Hotel offers
   - Hotel details

7. **Hotel Booking**
   - Create bookings
   - Retrieve bookings

8. **Car Rental**
   - Search cars
   - Book rentals

9. **Destination Content**
   - City information
   - Points of interest

10. **Travel Safety**
    - Travel advisories
    - Health alerts

11. **Analytics**
    - Price trends
    - Flight insights

### Rate Limiting Compliance

- Amadeus API limits respected
- Request queuing
- Exponential backoff
- Error handling

## File Structure Summary

```
/Users/waelgbe/Downloads/NewGBE/
├── README.md
├── DATABASE_SCHEMA.md
├── API_ARCHITECTURE.md
├── IMPLEMENTATION_GUIDE.md
├── ARCHITECTURE_SUMMARY.md (this file)
├── package.json
├── docker-compose.yml
├── Dockerfile
├── .env.example
└── src/
    ├── main.ts
    ├── app.module.ts
    ├── config/
    │   ├── typeorm.config.ts
    │   ├── redis.config.ts
    │   └── throttler.config.ts
    ├── common/
    │   ├── decorators/
    │   ├── guards/
    │   ├── interceptors/
    │   └── filters/
    ├── modules/
    │   ├── auth/
    │   ├── users/
    │   ├── flights/
    │   ├── hotels/
    │   ├── cars/
    │   ├── bookings/
    │   ├── payments/
    │   ├── travelers/
    │   ├── destinations/
    │   ├── analytics/
    │   └── notifications/
    └── integrations/
        └── amadeus/
```

## Next Steps

1. **Setup Environment**
   - Copy `.env.example` to `.env`
   - Fill in API credentials
   - Start Docker services

2. **Run Migrations**
   ```bash
   npm run migration:run
   ```

3. **Start Development**
   ```bash
   npm run start:dev
   ```

4. **Access Documentation**
   - API Docs: http://localhost:3000/api/docs
   - pgAdmin: http://localhost:5050
   - Redis Commander: http://localhost:8081

5. **Implement Features**
   - Follow IMPLEMENTATION_GUIDE.md
   - Implement modules phase by phase
   - Write tests as you go

## Support & Resources

- **NestJS Docs**: https://docs.nestjs.com
- **Amadeus Docs**: https://developers.amadeus.com
- **TypeORM Docs**: https://typeorm.io
- **Stripe Docs**: https://stripe.com/docs/api

## License

MIT
