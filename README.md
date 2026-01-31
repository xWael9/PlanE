# PlanE - Travel Booking Platform

A comprehensive travel booking platform integrating with Amadeus API, built with NestJS.

## Tech Stack

- **Framework**: NestJS + TypeScript
- **Database**: PostgreSQL
- **Cache**: Redis
- **API Integration**: Amadeus Travel API
- **Authentication**: JWT with Passport
- **Documentation**: Swagger/OpenAPI

## Architecture Overview

This project follows Clean Architecture principles with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                   Presentation Layer                     │
│              (Controllers, DTOs, Guards)                 │
├─────────────────────────────────────────────────────────┤
│                   Application Layer                      │
│           (Use Cases, Services, Interfaces)              │
├─────────────────────────────────────────────────────────┤
│                    Domain Layer                          │
│              (Entities, Value Objects)                   │
├─────────────────────────────────────────────────────────┤
│                 Infrastructure Layer                     │
│     (Database, External APIs, Cache, Messaging)          │
└─────────────────────────────────────────────────────────┘
```

## Project Structure

```
src/
├── modules/                    # Feature modules
│   ├── auth/                  # Authentication & Authorization
│   ├── users/                 # User management
│   ├── flights/               # Flight shopping & booking
│   ├── hotels/                # Hotel search & reservation
│   ├── cars/                  # Car rental services
│   ├── bookings/              # Unified booking management
│   ├── payments/              # Payment processing
│   ├── travelers/             # Traveler profiles
│   ├── destinations/          # Destination content
│   ├── analytics/             # Analytics & insights
│   └── notifications/         # Email/SMS notifications
├── integrations/              # External API integrations
│   └── amadeus/              # Amadeus API wrapper
├── common/                    # Shared utilities
│   ├── decorators/           # Custom decorators
│   ├── guards/               # Guards (auth, rate-limit)
│   ├── interceptors/         # Interceptors (logging, transform)
│   ├── filters/              # Exception filters
│   ├── pipes/                # Validation pipes
│   ├── middleware/           # Custom middleware
│   └── utils/                # Helper functions
├── config/                    # Configuration
├── database/                  # Database related
│   ├── migrations/           # Database migrations
│   ├── seeds/                # Seed data
│   └── entities/             # TypeORM entities
├── cache/                     # Redis caching
└── main.ts                   # Application entry point
```

## Getting Started

### Prerequisites

- Node.js >= 18
- PostgreSQL >= 14
- Redis >= 7
- Amadeus API credentials

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file:

```env
# Application
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=plane_db
DATABASE_USER=postgres
DATABASE_PASSWORD=password
DATABASE_SYNCHRONIZE=false

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRATION=1h
JWT_REFRESH_EXPIRATION=7d

# Amadeus API
AMADEUS_API_KEY=your-api-key
AMADEUS_API_SECRET=your-api-secret
AMADEUS_ENVIRONMENT=test # or production

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

### Database Setup

```bash
# Run migrations
npm run migration:run

# Seed database
npm run seed
```

### Running the Application

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

### API Documentation

Access Swagger documentation at: `http://localhost:3000/api/docs`

## Features

### Core Features

- ✅ User authentication & authorization (JWT)
- ✅ Flight search, pricing, and booking
- ✅ Hotel search and reservation
- ✅ Car rental services
- ✅ Multi-traveler profile management
- ✅ Payment integration
- ✅ Booking management (create, modify, cancel)
- ✅ Real-time flight status tracking
- ✅ Travel safety information
- ✅ Destination content
- ✅ Analytics and insights

### Technical Features

- ✅ Clean architecture with DDD principles
- ✅ Repository pattern for data access
- ✅ Redis caching for performance
- ✅ Rate limiting per user/IP
- ✅ Comprehensive error handling
- ✅ Request/response logging
- ✅ API versioning
- ✅ Database migrations
- ✅ Input validation
- ✅ OpenAPI documentation

## Architecture Decisions

### 1. Module Structure
Each feature is organized as a self-contained module with clear boundaries.

### 2. Database Design
- Normalized schema for data integrity
- Proper indexing for query performance
- Soft deletes for audit trail
- Timestamps on all tables

### 3. Caching Strategy
- Cache-aside pattern
- TTL-based expiration
- Cache warming for critical data
- Invalidation on updates

### 4. API Design
- RESTful principles
- Consistent response format
- Proper HTTP status codes
- Pagination for list endpoints

### 5. Security
- JWT-based authentication
- Role-based access control (RBAC)
- Rate limiting per endpoint
- Input validation and sanitization
- SQL injection prevention (TypeORM)

## Performance Optimizations

1. **Database Query Optimization**
   - Proper indexing on foreign keys and search fields
   - Query result caching
   - Connection pooling

2. **Redis Caching**
   - Flight search results (5 min TTL)
   - Hotel availability (10 min TTL)
   - Airport/airline data (24 hr TTL)
   - User sessions

3. **API Rate Limiting**
   - Per-user limits
   - Per-IP limits
   - Different limits for different endpoints

4. **Response Time**
   - Target: < 200ms for cached data
   - Target: < 2s for external API calls

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Deployment

### Docker

```bash
docker-compose up -d
```

### Production Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Redis configured
- [ ] SSL certificates installed
- [ ] Logging configured
- [ ] Monitoring setup
- [ ] Rate limits configured
- [ ] Backup strategy implemented

## Monitoring & Logging

- Application logs: Winston
- Error tracking: Sentry (recommended)
- Performance monitoring: APM tools
- Database monitoring: PostgreSQL stats

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT
