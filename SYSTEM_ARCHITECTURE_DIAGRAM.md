# PlanE System Architecture - Visual Diagrams

## High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                            CLIENT LAYER                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │   Web App    │  │  Mobile App  │  │  Admin Panel │                  │
│  │  (React/Vue) │  │(React Native)│  │   (React)    │                  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘                  │
│         │                  │                  │                          │
│         └──────────────────┼──────────────────┘                          │
│                            │                                             │
│                    ┌───────▼────────┐                                    │
│                    │  Load Balancer │                                    │
│                    │   (Nginx/ALB)  │                                    │
│                    └───────┬────────┘                                    │
└────────────────────────────┼──────────────────────────────────────────────┘
                             │
┌────────────────────────────┼──────────────────────────────────────────────┐
│                    API GATEWAY LAYER                                      │
│                    ┌───────▼────────┐                                    │
│                    │   API Gateway  │                                    │
│                    │  (Rate Limit,  │                                    │
│                    │   Auth, CORS)  │                                    │
│                    └───────┬────────┘                                    │
└────────────────────────────┼──────────────────────────────────────────────┘
                             │
┌────────────────────────────┼──────────────────────────────────────────────┐
│                   APPLICATION LAYER (NestJS)                              │
│                             │                                             │
│    ┌────────────────────────┼────────────────────────────┐               │
│    │                        │                            │               │
│    │  ┌─────────────────────▼─────────────────────┐     │               │
│    │  │         PRESENTATION LAYER                 │     │               │
│    │  │  ┌─────────────┐  ┌──────────────────┐    │     │               │
│    │  │  │ Controllers │  │  Guards/Filters  │    │     │               │
│    │  │  │   + DTOs    │  │  + Interceptors  │    │     │               │
│    │  │  └─────────────┘  └──────────────────┘    │     │               │
│    │  └─────────────────────┬─────────────────────┘     │               │
│    │                        │                            │               │
│    │  ┌─────────────────────▼─────────────────────┐     │               │
│    │  │         APPLICATION LAYER                  │     │               │
│    │  │  ┌──────────┐  ┌──────────┐  ┌─────────┐ │     │               │
│    │  │  │  Auth    │  │ Flights  │  │ Hotels  │ │     │               │
│    │  │  │ Service  │  │ Service  │  │ Service │ │     │               │
│    │  │  └──────────┘  └──────────┘  └─────────┘ │     │               │
│    │  │  ┌──────────┐  ┌──────────┐  ┌─────────┐ │     │               │
│    │  │  │   Cars   │  │ Bookings │  │ Payment │ │     │               │
│    │  │  │ Service  │  │ Service  │  │ Service │ │     │               │
│    │  │  └──────────┘  └──────────┘  └─────────┘ │     │               │
│    │  └─────────────────────┬─────────────────────┘     │               │
│    │                        │                            │               │
│    │  ┌─────────────────────▼─────────────────────┐     │               │
│    │  │           DOMAIN LAYER                     │     │               │
│    │  │  ┌──────────┐  ┌──────────┐  ┌─────────┐ │     │               │
│    │  │  │ Entities │  │  Value   │  │ Domain  │ │     │               │
│    │  │  │(TypeORM) │  │ Objects  │  │ Events  │ │     │               │
│    │  │  └──────────┘  └──────────┘  └─────────┘ │     │               │
│    │  └─────────────────────┬─────────────────────┘     │               │
│    │                        │                            │               │
│    └────────────────────────┼────────────────────────────┘               │
└─────────────────────────────┼──────────────────────────────────────────────┘
                              │
            ┌─────────────────┼─────────────────┐
            │                 │                 │
┌───────────▼────────┐ ┌──────▼──────┐ ┌───────▼──────────┐
│ INFRASTRUCTURE     │ │   CACHE     │ │   EXTERNAL APIs  │
│                    │ │             │ │                  │
│  ┌──────────────┐  │ │ ┌─────────┐ │ │  ┌────────────┐ │
│  │ PostgreSQL   │  │ │ │  Redis  │ │ │  │  Amadeus   │ │
│  │   Database   │  │ │ │  Cache  │ │ │  │    API     │ │
│  │              │  │ │ │         │ │ │  └────────────┘ │
│  │ • Users      │  │ │ │• Search │ │ │  ┌────────────┐ │
│  │ • Bookings   │  │ │ │• Session│ │ │  │   Stripe   │ │
│  │ • Payments   │  │ │ │• Data   │ │ │  │  Payment   │ │
│  │ • Travelers  │  │ │ └─────────┘ │ │  └────────────┘ │
│  │ • Analytics  │  │ │             │ │  ┌────────────┐ │
│  └──────────────┘  │ │             │ │  │   Email    │ │
│                    │ │             │ │  │  Service   │ │
└────────────────────┘ └─────────────┘ │  └────────────┘ │
                                       │  ┌────────────┐ │
                                       │  │    SMS     │ │
                                       │  │  Service   │ │
                                       │  └────────────┘ │
                                       └──────────────────┘
```

## Request Flow Diagram

### Flight Search Flow

```
┌─────────┐
│ Client  │
└────┬────┘
     │ 1. POST /flights/search
     │    (origin, destination, dates)
     ▼
┌────────────────┐
│  API Gateway   │
│  - Rate Limit  │
│  - JWT Auth    │
└────┬───────────┘
     │ 2. Validate & Forward
     ▼
┌──────────────────────┐
│ FlightsController    │
│ - Validate DTO       │
│ - Extract user info  │
└────┬─────────────────┘
     │ 3. Call service
     ▼
┌──────────────────────┐
│  FlightsService      │
│ - Business logic     │
│ - Cache check        │
└────┬─────────────────┘
     │ 4. Check cache
     ▼
┌──────────────────────┐      Cache Hit
│   Redis Cache        │─────────────┐
│ - Search results     │             │
└────┬─────────────────┘             │
     │ Cache Miss                    │
     │ 5. Fetch from Amadeus         │
     ▼                               │
┌──────────────────────┐             │
│ AmadeusFlightService │             │
│ - API wrapper        │             │
└────┬─────────────────┘             │
     │ 6. API call                   │
     ▼                               │
┌──────────────────────┐             │
│   Amadeus API        │             │
│ - Flight data        │             │
└────┬─────────────────┘             │
     │ 7. Response                   │
     ▼                               │
┌──────────────────────┐             │
│ AmadeusFlightService │             │
│ - Transform data     │             │
│ - Cache result       │             │
└────┬─────────────────┘             │
     │ 8. Save to cache              │
     ▼                               │
┌──────────────────────┐             │
│   Redis Cache        │◄────────────┘
└────┬─────────────────┘
     │ 9. Return data
     ▼
┌──────────────────────┐
│  FlightsService      │
│ - Log search         │
│ - Analytics          │
└────┬─────────────────┘
     │ 10. Save search history
     ▼
┌──────────────────────┐
│   PostgreSQL         │
│ - flight_searches    │
└────┬─────────────────┘
     │ 11. Return results
     ▼
┌──────────────────────┐
│ FlightsController    │
│ - Transform response │
└────┬─────────────────┘
     │ 12. HTTP Response
     ▼
┌──────────────────────┐
│   Client             │
│ - Display results    │
└──────────────────────┘
```

### Booking Creation Flow

```
┌─────────┐
│ Client  │
└────┬────┘
     │ 1. POST /flights/book
     │    (flight offers, travelers, contact)
     ▼
┌─────────────────────────────┐
│    Authentication Flow       │
│  - Verify JWT token          │
│  - Extract user ID           │
│  - Check permissions         │
└────┬────────────────────────┘
     │ 2. Authorized
     ▼
┌─────────────────────────────┐
│   FlightsController          │
│  - Validate booking DTO      │
│  - Check rate limits         │
└────┬────────────────────────┘
     │ 3. Valid request
     ▼
┌─────────────────────────────┐
│   FlightsService             │
│  - Start transaction         │
└────┬────────────────────────┘
     │ 4. Create booking record
     ▼
┌─────────────────────────────┐
│   BookingsService            │
│  - Create booking entity     │
│  - Generate reference        │
│  - Status: PENDING           │
└────┬────────────────────────┘
     │ 5. Save to DB
     ▼
┌─────────────────────────────┐
│   PostgreSQL                 │
│  - bookings table            │
│  - booking_travelers table   │
└────┬────────────────────────┘
     │ 6. Booking created
     ▼
┌─────────────────────────────┐
│   AmadeusFlightService       │
│  - Create flight order       │
│  - Submit to Amadeus         │
└────┬────────────────────────┘
     │ 7. API call
     ▼
┌─────────────────────────────┐
│   Amadeus API                │
│  - Validate availability     │
│  - Create PNR                │
│  - Return confirmation       │
└────┬────────────────────────┘
     │ 8. Order confirmed
     ▼
┌─────────────────────────────┐
│   FlightsService             │
│  - Update booking status     │
│  - Save PNR details          │
└────┬────────────────────────┘
     │ 9. Update DB
     ▼
┌─────────────────────────────┐
│   PostgreSQL                 │
│  - flight_bookings table     │
│  - Status: CONFIRMED         │
└────┬────────────────────────┘
     │ 10. Initiate payment
     ▼
┌─────────────────────────────┐
│   PaymentsService            │
│  - Create payment intent     │
│  - Calculate amount          │
└────┬────────────────────────┘
     │ 11. Create payment intent
     ▼
┌─────────────────────────────┐
│   Stripe API                 │
│  - Create PaymentIntent      │
│  - Return client secret      │
└────┬────────────────────────┘
     │ 12. Payment intent created
     ▼
┌─────────────────────────────┐
│   PaymentsService            │
│  - Save payment record       │
│  - Status: PENDING           │
└────┬────────────────────────┘
     │ 13. Clear caches
     ▼
┌─────────────────────────────┐
│   Redis Cache                │
│  - Invalidate search cache   │
│  - Clear related data        │
└────┬────────────────────────┘
     │ 14. Send confirmation
     ▼
┌─────────────────────────────┐
│   NotificationsService       │
│  - Queue email               │
│  - Queue SMS (optional)      │
└────┬────────────────────────┘
     │ 15. Commit transaction
     ▼
┌─────────────────────────────┐
│   FlightsService             │
│  - Commit DB transaction     │
│  - Return booking details    │
└────┬────────────────────────┘
     │ 16. Success response
     ▼
┌─────────────────────────────┐
│   Client                     │
│  - Show confirmation         │
│  - Process payment (Step 17) │
└─────────────────────────────┘
```

## Database Entity Relationships

```
┌──────────────────┐
│      users       │
│                  │
│  PK: id (uuid)   │
│  UK: email       │
│      password    │
│      firstName   │
│      lastName    │
│      role        │
│      status      │
└────────┬─────────┘
         │ 1:N
         │
    ┌────┴────┬─────────────┬──────────────┐
    │         │             │              │
    │         │             │              │
┌───▼──────┐ │  ┌──────────▼────┐  ┌──────▼──────────┐
│travelers │ │  │   bookings     │  │refresh_tokens   │
│          │ │  │                │  │                 │
│PK: id    │ │  │  PK: id        │  │  PK: id         │
│FK: userId│ │  │  FK: userId    │  │  FK: userId     │
│  passport│ │  │  reference     │  │  token          │
│  name    │ │  │  type          │  │  expiresAt      │
│  dob     │ │  │  status        │  └─────────────────┘
└──────────┘ │  │  totalAmount   │
             │  │  currency      │
             │  └────────┬───────┘
             │           │ 1:N
             │      ┌────┴────┬────────────┬──────────────┐
             │      │         │            │              │
             │  ┌───▼──────┐ │ ┌──────────▼────┐ ┌───────▼────────┐
             │  │ flight_  │ │ │  hotel_       │ │   car_         │
             │  │ bookings │ │ │  bookings     │ │   bookings     │
             │  │          │ │ │               │ │                │
             │  │PK: id    │ │ │  PK: id       │ │  PK: id        │
             │  │FK:booking│ │ │  FK: booking  │ │  FK: booking   │
             │  │  amadeusP│ │ │  amadeusBookin│ │  amadeusBookin │
             │  │  airlineP│ │ │  hotelId      │ │  provider      │
             │  │  origin  │ │ │  checkIn      │ │  pickup        │
             │  │  dest    │ │ │  checkOut     │ │  dropoff       │
             │  └────┬─────┘ │ └───────────────┘ └────────────────┘
             │       │ 1:N   │
             │  ┌────▼─────┐ │
             │  │ flight_  │ │
             │  │ segments │ │
             │  │          │ │
             │  │PK: id    │ │
             │  │FK:flightB│ │
             │  │  carrier │ │
             │  │  flightNo│ │
             │  │  depart  │ │
             │  │  arrival │ │
             │  └──────────┘ │
             │               │
             └───────┬───────┘
                     │ 1:N
                ┌────▼──────┐
                │ booking_  │
                │ travelers │
                │           │
                │PK: id     │
                │FK:booking │
                │FK:traveler│
                │  data     │
                └───────────┘

┌──────────────┐
│   bookings   │
└────────┬─────┘
         │ 1:N
    ┌────▼────┐
    │payments │
    │         │
    │PK: id   │
    │FK:booking│
    │FK: userId│
    │  amount │
    │  status │
    │  method │
    └────┬────┘
         │ 1:N
    ┌────▼────┐
    │ refunds │
    │         │
    │PK: id   │
    │FK:payment│
    │  amount │
    │  status │
    └─────────┘
```

## Module Dependency Graph

```
                     ┌──────────────┐
                     │  AppModule   │
                     └──────┬───────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼────────┐  ┌───────▼────────┐  ┌──────▼──────────┐
│  AuthModule    │  │  ConfigModule  │  │ ThrottlerModule │
│                │  │   (Global)     │  │  (Rate Limit)   │
│ • JwtModule    │  └────────────────┘  └─────────────────┘
│ • PassportMod  │
│ • UsersModule  │         │
└────────────────┘         │
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────▼────────┐ ┌───────▼────────┐ ┌──────▼──────────┐
│ TypeORMModule  │ │  CacheModule   │ │ AmadeusModule   │
│  (PostgreSQL)  │ │   (Redis)      │ │                 │
└────────────────┘ └────────────────┘ │ • FlightService │
                                      │ • HotelService  │
                                      │ • CarService    │
                                      │ • RefDataServ   │
                                      │ • SafetyService │
                                      │ • AnalyticsSrv  │
                                      └─────────────────┘

┌─────────────────────────────────────────────────────────┐
│              Feature Modules                             │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ Flights  │  │  Hotels  │  │   Cars   │              │
│  │ Module   │  │  Module  │  │  Module  │              │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘              │
│       │             │             │                     │
│       └─────────────┼─────────────┘                     │
│                     │                                   │
│              ┌──────▼──────┐                            │
│              │  Bookings   │                            │
│              │   Module    │                            │
│              └──────┬──────┘                            │
│                     │                                   │
│       ┌─────────────┼─────────────┐                     │
│       │             │             │                     │
│  ┌────▼─────┐  ┌────▼─────┐ ┌────▼────────┐            │
│  │ Payments │  │Travelers │ │Notifications│            │
│  │  Module  │  │  Module  │ │   Module    │            │
│  └──────────┘  └──────────┘ └─────────────┘            │
│                                                          │
│  ┌────────────┐  ┌─────────────┐                       │
│  │Destinations│  │  Analytics  │                       │
│  │   Module   │  │    Module   │                       │
│  └────────────┘  └─────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

## Caching Architecture

```
┌────────────────────────────────────────────┐
│           Client Request                   │
└──────────────┬─────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│         API Endpoint                          │
│  (Controller → Service)                       │
└──────────────┬───────────────────────────────┘
               │
               ▼
        ┌──────────────┐
        │ Cache Check  │
        └──────┬───────┘
               │
         ┌─────┴──────┐
         │            │
    Cache Hit    Cache Miss
         │            │
         │            ▼
         │     ┌──────────────┐
         │     │ Fetch from   │
         │     │ External API │
         │     │ or Database  │
         │     └──────┬───────┘
         │            │
         │            ▼
         │     ┌──────────────┐
         │     │  Transform   │
         │     │    Data      │
         │     └──────┬───────┘
         │            │
         │            ▼
         │     ┌──────────────┐
         │     │  Store in    │
         │     │    Cache     │
         │     │  (with TTL)  │
         │     └──────┬───────┘
         │            │
         └────────┬───┘
                  │
                  ▼
         ┌──────────────┐
         │ Return Data  │
         └──────┬───────┘
                │
                ▼
         ┌──────────────┐
         │   Response   │
         └──────────────┘

┌─────────────────────────────────────────┐
│      Redis Cache Structure              │
│                                         │
│  flight:search:{hash}                   │
│  ├─ TTL: 300s                          │
│  └─ Value: JSON search results         │
│                                         │
│  flight:offer:{offerId}                 │
│  ├─ TTL: 300s                          │
│  └─ Value: JSON offer details          │
│                                         │
│  hotel:search:{hash}                    │
│  ├─ TTL: 600s                          │
│  └─ Value: JSON hotel results          │
│                                         │
│  airport:{iataCode}                     │
│  ├─ TTL: 86400s (24h)                  │
│  └─ Value: JSON airport info           │
│                                         │
│  session:{userId}                       │
│  ├─ TTL: 3600s (1h)                    │
│  └─ Value: User session data           │
│                                         │
│  ratelimit:{ip}:{endpoint}              │
│  ├─ TTL: 60s                           │
│  └─ Value: Request count               │
└─────────────────────────────────────────┘
```

## Security Layers

```
┌────────────────────────────────────────────┐
│         Client Request                      │
└──────────────┬─────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│       Layer 1: Network Security              │
│  • HTTPS/TLS encryption                      │
│  • CORS policy                               │
│  • Firewall rules                            │
└──────────────┬───────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│       Layer 2: API Gateway                   │
│  • Rate limiting (Throttler)                 │
│  • Request size limits                       │
│  • IP whitelisting/blacklisting              │
└──────────────┬───────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│       Layer 3: Authentication                │
│  • JWT validation (JwtAuthGuard)             │
│  • Token expiration check                    │
│  • User status verification                  │
└──────────────┬───────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│       Layer 4: Authorization                 │
│  • Role-based access (RolesGuard)            │
│  • Resource ownership check                  │
│  • Permission validation                     │
└──────────────┬───────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│       Layer 5: Input Validation              │
│  • DTO validation (class-validator)          │
│  • Type checking                             │
│  • Sanitization                              │
│  • XSS prevention                            │
└──────────────┬───────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│       Layer 6: Business Logic                │
│  • Application logic                         │
│  • Database operations                       │
│  • External API calls                        │
└──────────────┬───────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│       Layer 7: Data Security                 │
│  • SQL injection prevention (TypeORM)        │
│  • Password hashing (bcrypt)                 │
│  • Sensitive data exclusion                  │
│  • Audit logging                             │
└──────────────┬───────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────┐
│         Secure Response                      │
│  • Sanitized data                            │
│  • Security headers (Helmet)                 │
│  • No sensitive information                  │
└──────────────────────────────────────────────┘
```

## Deployment Architecture (Production)

```
                    ┌────────────────┐
                    │   CloudFlare   │
                    │  (CDN + DDoS)  │
                    └────────┬───────┘
                             │
                    ┌────────▼───────┐
                    │ Load Balancer  │
                    │   (AWS ALB)    │
                    └────────┬───────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼────┐ ┌───────▼────┐ ┌──────▼──────┐
    │   NestJS     │ │   NestJS   │ │   NestJS    │
    │ Instance 1   │ │ Instance 2 │ │ Instance 3  │
    │  (Docker)    │ │  (Docker)  │ │  (Docker)   │
    └─────────┬────┘ └───────┬────┘ └──────┬──────┘
              │              │              │
              └──────────────┼──────────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼────┐ ┌───────▼────────┐ ┌──▼────────────┐
    │ PostgreSQL   │ │ Redis Cluster  │ │  S3 Storage   │
    │   (RDS)      │ │   (ElastiCache)│ │  (Optional)   │
    │              │ │                │ │               │
    │ • Primary    │ │ • Master       │ │ • Uploads     │
    │ • Read Replic│ │ • Replicas     │ │ • Logs        │
    └──────────────┘ └────────────────┘ └───────────────┘

┌──────────────────────────────────────────────────────┐
│            Monitoring & Observability                │
│                                                      │
│  ┌────────────┐  ┌────────────┐  ┌──────────────┐  │
│  │   Sentry   │  │   Datadog  │  │  CloudWatch  │  │
│  │   Errors   │  │   APM      │  │    Logs      │  │
│  └────────────┘  └────────────┘  └──────────────┘  │
└──────────────────────────────────────────────────────┘
```

This comprehensive visual documentation provides a clear understanding of the system architecture, data flow, and component interactions.
