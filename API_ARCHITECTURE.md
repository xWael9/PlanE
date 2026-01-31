# PlanE API Architecture

## Overview

This document outlines the complete API architecture for the PlanE travel booking platform.

## API Endpoint Design

### Base URL Structure

```
Production: https://api.plane.com/api/v1
Development: http://localhost:3000/api/v1
Documentation: http://localhost:3000/api/docs
```

### API Versioning

- **Strategy**: URI versioning (`/api/v1`, `/api/v2`)
- **Current Version**: v1
- **Backward Compatibility**: Maintained for at least 6 months after new version release

## Authentication & Authorization

### Authentication Flow

```
┌─────────┐         ┌──────────┐         ┌──────────┐
│ Client  │────────▶│   Auth   │────────▶│ Database │
│         │◀────────│ Service  │◀────────│          │
└─────────┘         └──────────┘         └──────────┘
     │                    │
     │              JWT Token
     │                    │
     ▼                    ▼
┌─────────────────────────────┐
│   Authenticated Requests    │
└─────────────────────────────┘
```

### JWT Token Structure

```json
{
  "sub": "user-uuid",
  "email": "user@example.com",
  "role": "customer",
  "iat": 1234567890,
  "exp": 1234571490
}
```

### Token Endpoints

#### POST /auth/register
Register a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01",
  "nationality": "USA"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "customer",
    "status": "active"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "1h"
}
```

#### POST /auth/login
Authenticate user and receive tokens.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response:** Same as register

#### POST /auth/refresh
Refresh access token using refresh token.

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "1h"
}
```

#### POST /auth/logout
Revoke refresh token.

#### POST /auth/password/request-reset
Request password reset email.

#### POST /auth/password/reset
Reset password with token.

## Flight Endpoints

### Search & Shopping

#### POST /flights/search
Search for available flights.

**Request:**
```json
{
  "origin": "JFK",
  "destination": "LAX",
  "departureDate": "2024-12-25",
  "returnDate": "2024-12-30",
  "adults": 2,
  "children": 0,
  "infants": 0,
  "cabinClass": "ECONOMY",
  "nonStop": false,
  "currency": "USD",
  "maxResults": 50
}
```

**Response:**
```json
{
  "data": [
    {
      "id": "offer-id",
      "type": "flight-offer",
      "source": "GDS",
      "instantTicketingRequired": false,
      "nonHomogeneous": false,
      "oneWay": false,
      "lastTicketingDate": "2024-12-20",
      "numberOfBookableSeats": 9,
      "itineraries": [
        {
          "duration": "PT6H30M",
          "segments": [
            {
              "departure": {
                "iataCode": "JFK",
                "terminal": "4",
                "at": "2024-12-25T08:00:00"
              },
              "arrival": {
                "iataCode": "LAX",
                "terminal": "7",
                "at": "2024-12-25T11:30:00"
              },
              "carrierCode": "AA",
              "number": "100",
              "aircraft": {
                "code": "321"
              },
              "operating": {
                "carrierCode": "AA"
              },
              "duration": "PT6H30M",
              "id": "1",
              "numberOfStops": 0
            }
          ]
        }
      ],
      "price": {
        "currency": "USD",
        "total": "450.00",
        "base": "400.00",
        "fees": [
          {
            "amount": "50.00",
            "type": "TICKETING"
          }
        ],
        "grandTotal": "450.00"
      },
      "pricingOptions": {
        "fareType": ["PUBLISHED"],
        "includedCheckedBagsOnly": true
      },
      "validatingAirlineCodes": ["AA"],
      "travelerPricings": [
        {
          "travelerId": "1",
          "fareOption": "STANDARD",
          "travelerType": "ADULT",
          "price": {
            "currency": "USD",
            "total": "225.00",
            "base": "200.00"
          },
          "fareDetailsBySegment": [
            {
              "segmentId": "1",
              "cabin": "ECONOMY",
              "fareBasis": "YLOWUS",
              "class": "Y",
              "includedCheckedBags": {
                "quantity": 1
              }
            }
          ]
        }
      ]
    }
  ],
  "meta": {
    "count": 50,
    "links": {
      "self": "https://api.plane.com/api/v1/flights/search"
    }
  },
  "dictionaries": {
    "locations": {
      "JFK": {
        "cityCode": "NYC",
        "countryCode": "US"
      },
      "LAX": {
        "cityCode": "LAX",
        "countryCode": "US"
      }
    },
    "aircraft": {
      "321": "AIRBUS A321"
    },
    "carriers": {
      "AA": "American Airlines"
    }
  }
}
```

**Rate Limit:** 30 requests/minute
**Cache TTL:** 5 minutes

#### POST /flights/price
Get detailed pricing for specific flight offers.

**Request:**
```json
{
  "flightOffers": [
    {
      "id": "offer-id",
      "...": "complete flight offer object"
    }
  ]
}
```

#### GET /flights/dates
Search for best flight dates (inspiration search).

**Query Parameters:**
- `origin`: IATA airport code (required)
- `destination`: IATA airport code (required)

#### POST /flights/seatmaps
Get available seat maps for flights.

**Request:**
```json
{
  "flightOffers": [...]
}
```

#### GET /flights/status/:carrierCode/:flightNumber
Get real-time flight status.

**Query Parameters:**
- `date`: Scheduled departure date (YYYY-MM-DD)

**Response:**
```json
{
  "data": {
    "flightNumber": "100",
    "carrierCode": "AA",
    "departure": {
      "iataCode": "JFK",
      "scheduledTime": "2024-12-25T08:00:00",
      "estimatedTime": "2024-12-25T08:15:00",
      "terminal": "4",
      "gate": "B23"
    },
    "arrival": {
      "iataCode": "LAX",
      "scheduledTime": "2024-12-25T11:30:00",
      "estimatedTime": "2024-12-25T11:45:00",
      "terminal": "7",
      "gate": "A12"
    },
    "status": "DELAYED",
    "aircraft": {
      "code": "321"
    }
  }
}
```

### Booking & Order Management

#### POST /flights/book
Create a flight booking.

**Request:**
```json
{
  "flightOffers": [...],
  "travelers": [
    {
      "id": "1",
      "travelerType": "ADULT",
      "name": {
        "firstName": "John",
        "lastName": "Doe"
      },
      "gender": "MALE",
      "dateOfBirth": "1990-01-01",
      "contact": {
        "emailAddress": "john@example.com",
        "phones": [
          {
            "deviceType": "MOBILE",
            "countryCallingCode": "1",
            "number": "234567890"
          }
        ]
      },
      "documents": [
        {
          "documentType": "PASSPORT",
          "number": "AB123456",
          "expiryDate": "2030-12-31",
          "issuanceCountry": "US",
          "nationality": "US"
        }
      ]
    }
  ],
  "contacts": [
    {
      "addresseeName": {
        "firstName": "John",
        "lastName": "Doe"
      },
      "purpose": "STANDARD",
      "phones": [
        {
          "deviceType": "MOBILE",
          "countryCallingCode": "1",
          "number": "234567890"
        }
      ],
      "emailAddress": "john@example.com"
    }
  ],
  "remarks": {
    "general": [
      {
        "subType": "GENERAL_MISCELLANEOUS",
        "text": "Special meal request"
      }
    ]
  }
}
```

**Response:**
```json
{
  "data": {
    "id": "order-id",
    "type": "flight-order",
    "queuingOfficeId": "NCE4D31SB",
    "associatedRecords": [
      {
        "reference": "ABC123",
        "creationDate": "2024-12-20T10:30:00",
        "originSystemCode": "GDS",
        "flightOfferId": "offer-id"
      }
    ],
    "flightOffers": [...],
    "travelers": [...],
    "contacts": [...]
  }
}
```

**Rate Limit:** 10 requests/minute

#### GET /flights/orders/:orderId
Retrieve flight order details.

#### DELETE /flights/orders/:orderId
Cancel a flight order.

#### PATCH /flights/orders/:orderId
Modify a flight order (if allowed by fare rules).

## Hotel Endpoints

### Search & Shopping

#### POST /hotels/search
Search for available hotels.

**Request:**
```json
{
  "cityCode": "NYC",
  "checkInDate": "2024-12-25",
  "checkOutDate": "2024-12-30",
  "adults": 2,
  "rooms": 1,
  "radius": 5,
  "currency": "USD",
  "ratings": [4, 5],
  "amenities": ["WIFI", "POOL"],
  "priceRange": "100-500",
  "boardType": "BREAKFAST"
}
```

**Response:**
```json
{
  "data": [
    {
      "type": "hotel-offers",
      "hotel": {
        "hotelId": "MCLONGHM",
        "name": "Marriott Hotel",
        "rating": "5",
        "cityCode": "NYC",
        "latitude": 40.7589,
        "longitude": -73.9851,
        "address": {
          "lines": ["1535 Broadway"],
          "postalCode": "10036",
          "cityName": "New York",
          "countryCode": "US"
        },
        "amenities": ["WIFI", "POOL", "PARKING", "GYM"]
      },
      "available": true,
      "offers": [
        {
          "id": "offer-id",
          "checkInDate": "2024-12-25",
          "checkOutDate": "2024-12-30",
          "roomQuantity": 1,
          "rateCode": "RAC",
          "room": {
            "type": "A1K",
            "typeEstimated": {
              "category": "DELUXE_ROOM",
              "beds": 1,
              "bedType": "KING"
            },
            "description": {
              "text": "Deluxe King Room with city view"
            }
          },
          "guests": {
            "adults": 2
          },
          "price": {
            "currency": "USD",
            "total": "750.00",
            "base": "650.00",
            "taxes": [
              {
                "amount": "100.00",
                "currency": "USD",
                "code": "TOTAL_TAX"
              }
            ]
          },
          "policies": {
            "cancellation": {
              "type": "FULL_STAY",
              "deadline": "2024-12-20T23:59:00"
            }
          },
          "boardType": "BREAKFAST"
        }
      ]
    }
  ],
  "meta": {
    "count": 25
  }
}
```

**Rate Limit:** 30 requests/minute
**Cache TTL:** 10 minutes

#### GET /hotels/:hotelId/offers
Get available offers for a specific hotel.

**Query Parameters:**
- `checkInDate`: Check-in date (YYYY-MM-DD)
- `checkOutDate`: Check-out date (YYYY-MM-DD)
- `adults`: Number of adults
- `roomQuantity`: Number of rooms
- `currency`: Currency code

#### GET /hotels/:hotelId/details
Get detailed hotel information.

#### POST /hotels/search/geocode
Search hotels by geographic coordinates.

**Request:**
```json
{
  "latitude": 40.7589,
  "longitude": -73.9851,
  "radius": 5,
  "checkInDate": "2024-12-25",
  "checkOutDate": "2024-12-30",
  "adults": 2
}
```

### Booking

#### POST /hotels/book
Create a hotel booking.

**Request:**
```json
{
  "offerId": "offer-id",
  "guests": [
    {
      "id": 1,
      "name": {
        "firstName": "John",
        "lastName": "Doe"
      },
      "contact": {
        "emailAddress": "john@example.com",
        "phone": "+1234567890"
      }
    }
  ],
  "payments": [
    {
      "method": "creditCard",
      "card": {
        "vendorCode": "VI",
        "cardNumber": "4111111111111111",
        "expiryDate": "2025-12"
      }
    }
  ],
  "rooms": [...]
}
```

## Car Rental Endpoints

#### POST /cars/search
Search for available car rentals.

**Request:**
```json
{
  "pickupLocation": "JFK",
  "dropoffLocation": "JFK",
  "pickupDatetime": "2024-12-25T10:00:00",
  "dropoffDatetime": "2024-12-30T10:00:00",
  "driverAge": 30,
  "currency": "USD"
}
```

#### POST /cars/book
Book a car rental.

## Booking Management Endpoints

#### GET /bookings
Get all user bookings (paginated).

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `status`: Filter by status
- `type`: Filter by type (flight, hotel, car)
- `startDate`: Filter by date range
- `endDate`: Filter by date range

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "bookingReference": "ABCD1234",
      "bookingType": "flight",
      "status": "confirmed",
      "totalAmount": 450.00,
      "currency": "USD",
      "paymentStatus": "paid",
      "createdAt": "2024-12-20T10:00:00Z",
      "flight": {
        "origin": "JFK",
        "destination": "LAX",
        "departureDateTime": "2024-12-25T08:00:00",
        "arrivalDateTime": "2024-12-25T11:30:00",
        "airlinePnr": "ABC123",
        "passengers": [...]
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3
  }
}
```

#### GET /bookings/:bookingReference
Get booking details by reference.

#### PATCH /bookings/:bookingReference
Modify booking.

#### DELETE /bookings/:bookingReference/cancel
Cancel booking.

## Traveler Profile Endpoints

#### GET /travelers
Get all traveler profiles for the user.

#### POST /travelers
Create a new traveler profile.

**Request:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "dateOfBirth": "1990-01-01",
  "gender": "M",
  "nationality": "USA",
  "passportNumber": "AB123456",
  "passportExpiry": "2030-12-31",
  "passportIssuingCountry": "USA",
  "knownTravelerNumber": "12345678",
  "frequentFlyerPrograms": [
    {
      "airline": "AA",
      "number": "1234567890"
    }
  ],
  "mealPreferences": ["VEGETARIAN"],
  "seatPreferences": {
    "position": "WINDOW",
    "section": "FRONT"
  },
  "specialAssistance": ["WHEELCHAIR"],
  "isPrimary": true
}
```

#### GET /travelers/:travelerId
Get traveler profile details.

#### PATCH /travelers/:travelerId
Update traveler profile.

#### DELETE /travelers/:travelerId
Delete traveler profile.

## Payment Endpoints

#### POST /payments/intent
Create payment intent.

**Request:**
```json
{
  "bookingId": "uuid",
  "amount": 450.00,
  "currency": "USD",
  "paymentMethod": "card"
}
```

**Response:**
```json
{
  "clientSecret": "pi_xxx_secret_xxx",
  "paymentIntentId": "pi_xxx"
}
```

#### POST /payments/confirm
Confirm payment.

#### GET /payments/:paymentId
Get payment details.

#### POST /payments/:paymentId/refund
Request refund.

## Destination & Content Endpoints

#### GET /destinations
Get popular destinations.

**Query Parameters:**
- `countryCode`: Filter by country
- `page`: Page number
- `limit`: Items per page

#### GET /destinations/:cityCode
Get destination details.

**Response:**
```json
{
  "data": {
    "cityCode": "NYC",
    "cityName": "New York",
    "countryCode": "US",
    "countryName": "United States",
    "description": "The city that never sleeps...",
    "bestTimeToVisit": "April to June, September to November",
    "currency": "USD",
    "language": "English",
    "timezone": "America/New_York",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "attractions": [
      {
        "name": "Statue of Liberty",
        "type": "LANDMARK",
        "description": "...",
        "coordinates": {...}
      }
    ]
  }
}
```

#### GET /destinations/:cityCode/safety
Get safety information for destination.

**Response:**
```json
{
  "data": {
    "countryCode": "US",
    "riskLevel": "low",
    "healthAlerts": [],
    "travelAdvisories": [],
    "vaccinationRequirements": [],
    "visaRequirements": {
      "required": false,
      "type": "ESTA"
    },
    "emergencyNumbers": {
      "police": "911",
      "ambulance": "911",
      "fire": "911"
    },
    "lastUpdated": "2024-12-20T00:00:00Z"
  }
}
```

## Analytics Endpoints

#### GET /analytics/flight-trends
Get flight price trends and predictions.

**Query Parameters:**
- `origin`: IATA code
- `destination`: IATA code
- `departureDate`: YYYY-MM-DD

#### GET /analytics/popular-routes
Get popular flight routes.

#### GET /analytics/search-insights
Get user search insights (admin only).

## Reference Data Endpoints

#### GET /airports
Search airports.

**Query Parameters:**
- `query`: Search term
- `cityCode`: Filter by city
- `countryCode`: Filter by country

**Response:**
```json
{
  "data": [
    {
      "iataCode": "JFK",
      "icaoCode": "KJFK",
      "name": "John F Kennedy International Airport",
      "cityName": "New York",
      "cityCode": "NYC",
      "countryCode": "US",
      "latitude": 40.6413,
      "longitude": -73.7781,
      "timezone": "America/New_York"
    }
  ]
}
```

#### GET /airlines
Get airline information.

#### GET /airlines/:airlineCode
Get specific airline details.

## Response Format

### Success Response

```json
{
  "data": {...},
  "meta": {
    "timestamp": "2024-12-20T10:00:00Z",
    "requestId": "uuid"
  }
}
```

### Error Response

```json
{
  "statusCode": 400,
  "message": "Invalid request parameters",
  "error": "Bad Request",
  "errors": [
    {
      "field": "origin",
      "message": "Invalid IATA airport code"
    }
  ],
  "timestamp": "2024-12-20T10:00:00Z",
  "path": "/api/v1/flights/search"
}
```

### Pagination Format

```json
{
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

## HTTP Status Codes

- `200 OK`: Successful request
- `201 Created`: Resource created
- `204 No Content`: Successful request with no content
- `400 Bad Request`: Invalid request parameters
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource conflict
- `422 Unprocessable Entity`: Validation error
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error
- `502 Bad Gateway`: Upstream service error
- `503 Service Unavailable`: Service temporarily unavailable

## Rate Limiting

### Rate Limit Headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640001600
```

### Rate Limit Response (429)

```json
{
  "statusCode": 429,
  "message": "Rate limit exceeded",
  "error": "Too Many Requests",
  "retryAfter": 60
}
```

### Endpoint-Specific Limits

| Endpoint Category | Limit | Window |
|-------------------|-------|--------|
| Authentication | 5 | 15 min |
| Flight Search | 30 | 1 min |
| Hotel Search | 30 | 1 min |
| Car Search | 20 | 1 min |
| Booking Creation | 10 | 1 min |
| Payment Processing | 5 | 1 min |
| General API | 100 | 1 min |

## Caching Strategy

### Client-Side Caching

```
Cache-Control: public, max-age=300
ETag: "33a64df551425fcc55e4d42a148795d9f25f89d4"
```

### Server-Side Caching (Redis)

| Data Type | TTL | Invalidation Trigger |
|-----------|-----|---------------------|
| Flight Search | 5 min | New booking |
| Flight Offers | 5 min | Price change |
| Hotel Search | 10 min | New booking |
| Hotel Details | 1 hour | Manual update |
| Airport Data | 24 hours | Manual update |
| Airline Data | 24 hours | Manual update |
| User Session | 1 hour | Logout |

## Error Handling

### Error Categories

1. **Validation Errors** (400)
   - Invalid input parameters
   - Missing required fields
   - Format errors

2. **Authentication Errors** (401)
   - Missing token
   - Invalid token
   - Expired token

3. **Authorization Errors** (403)
   - Insufficient permissions
   - Resource access denied

4. **Resource Errors** (404)
   - Resource not found
   - Endpoint not found

5. **Business Logic Errors** (422)
   - Booking not available
   - Payment failed
   - Cancellation not allowed

6. **External Service Errors** (502/503)
   - Amadeus API unavailable
   - Payment gateway timeout
   - Third-party service error

### Retry Logic

- **Idempotent operations** (GET, PUT, DELETE): Automatic retry with exponential backoff
- **Non-idempotent operations** (POST): Client-side retry with idempotency keys
- **Max retries**: 3
- **Backoff strategy**: Exponential (1s, 2s, 4s)

## Security

### Request Headers

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
X-Request-ID: uuid
X-Client-Version: 1.0.0
```

### CORS Policy

```javascript
{
  origin: ['https://plane.com', 'https://www.plane.com'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Authorization', 'Content-Type', 'X-Request-ID'],
  credentials: true,
  maxAge: 86400
}
```

### Input Validation

- All inputs validated using class-validator
- SQL injection prevention via TypeORM
- XSS prevention via sanitization
- CSRF protection for state-changing operations

## API Documentation

- **Format**: OpenAPI 3.0 (Swagger)
- **Interactive docs**: Available at `/api/docs`
- **Export formats**: JSON, YAML
- **Code generation**: Available for popular languages

## Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| Response Time (Cached) | < 200ms | p95 |
| Response Time (Uncached) | < 2s | p95 |
| Availability | 99.9% | Monthly |
| Error Rate | < 0.1% | Daily |
| Throughput | 1000 req/s | Peak |

## Monitoring & Observability

### Metrics Collected

- Request rate
- Response time
- Error rate
- Cache hit ratio
- Database query time
- External API latency
- Rate limit hits

### Logging

- Request/response logging
- Error logging with stack traces
- Audit logging for critical operations
- Performance logging for slow queries

### Tracing

- Distributed tracing with correlation IDs
- Request flow tracking
- External API call tracking
