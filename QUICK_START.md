# PlanE Backend - Quick Start Guide

Get your PlanE travel booking platform up and running in 15 minutes!

## Prerequisites

Before you begin, ensure you have:

- ✅ Node.js 18+ installed
- ✅ Docker and Docker Compose installed
- ✅ Amadeus API credentials ([Get them here](https://developers.amadeus.com))
- ✅ Stripe API credentials ([Get them here](https://dashboard.stripe.com/apikeys))

## Step 1: Clone and Setup (2 minutes)

```bash
# Navigate to your project directory
cd /Users/waelgbe/Downloads/NewGBE

# Install dependencies
npm install
```

## Step 2: Configure Environment (3 minutes)

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your credentials
nano .env  # or use your preferred editor
```

**Minimal required configuration:**
```env
# JWT Secrets (generate random strings)
JWT_SECRET=your-random-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-key-here

# Amadeus API (get from https://developers.amadeus.com)
AMADEUS_API_KEY=your_amadeus_api_key
AMADEUS_API_SECRET=your_amadeus_api_secret
AMADEUS_ENVIRONMENT=test

# Stripe (get from https://dashboard.stripe.com/apikeys)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

**Generate secure JWT secrets:**
```bash
# Generate JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate JWT_REFRESH_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 3: Start Services with Docker (5 minutes)

```bash
# Start PostgreSQL and Redis
docker-compose up -d postgres redis

# Wait for services to be ready (about 30 seconds)
docker-compose ps

# Verify services are healthy
docker-compose logs postgres redis
```

## Step 4: Setup Database (2 minutes)

```bash
# Run database migrations
npm run migration:run

# (Optional) Seed with sample data
npm run seed
```

## Step 5: Start Development Server (1 minute)

```bash
# Start the application in development mode
npm run start:dev
```

You should see:
```
🚀 Application is running on: http://localhost:3000/api/v1
📚 Swagger documentation: http://localhost:3000/api/v1/docs
```

## Step 6: Test Your API (2 minutes)

### Option A: Using Swagger UI (Recommended)

1. Open your browser: http://localhost:3000/api/v1/docs
2. Try the `POST /auth/register` endpoint:
   ```json
   {
     "email": "test@example.com",
     "password": "Test123!@#",
     "firstName": "John",
     "lastName": "Doe",
     "phone": "+1234567890",
     "dateOfBirth": "1990-01-01",
     "nationality": "USA"
   }
   ```
3. Copy the `accessToken` from the response
4. Click "Authorize" button at the top
5. Paste your token and click "Authorize"
6. Try other endpoints!

### Option B: Using cURL

```bash
# Register a new user
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!@#",
    "firstName": "John",
    "lastName": "Doe",
    "nationality": "USA"
  }'

# Save the accessToken from response

# Search for flights
curl -X POST http://localhost:3000/api/v1/flights/search \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "origin": "JFK",
    "destination": "LAX",
    "departureDate": "2025-03-15",
    "adults": 1,
    "cabinClass": "ECONOMY"
  }'
```

## What's Next?

### Explore the API

**Available Endpoints:**

| Category | Endpoints | Description |
|----------|-----------|-------------|
| **Auth** | `/auth/*` | Authentication & registration |
| **Flights** | `/flights/*` | Search, price, book flights |
| **Hotels** | `/hotels/*` | Search, book hotels |
| **Cars** | `/cars/*` | Search, book car rentals |
| **Bookings** | `/bookings/*` | Manage all bookings |
| **Travelers** | `/travelers/*` | Manage traveler profiles |
| **Payments** | `/payments/*` | Process payments |
| **Destinations** | `/destinations/*` | Destination info & safety |

### Try These Workflows

#### 1. Complete Flight Booking Flow

```bash
# 1. Register & Login (get token)
# 2. Search flights
POST /flights/search

# 3. Price specific offers
POST /flights/price

# 4. Create traveler profile
POST /travelers

# 5. Create booking
POST /flights/book

# 6. Process payment
POST /payments/intent
POST /payments/confirm

# 7. View booking
GET /bookings/{reference}
```

#### 2. Hotel Search & Booking

```bash
# 1. Search hotels in a city
POST /hotels/search

# 2. Get specific hotel offers
GET /hotels/{hotelId}/offers

# 3. Book hotel
POST /hotels/book

# 4. Process payment
POST /payments/intent
```

## Development Tools

### Database Management

Start pgAdmin:
```bash
docker-compose --profile tools up -d pgadmin
```
Access at: http://localhost:5050
- Email: admin@plane.com
- Password: admin

### Redis Management

Start Redis Commander:
```bash
docker-compose --profile tools up -d redis-commander
```
Access at: http://localhost:8081

### API Documentation

Access Swagger UI at: http://localhost:3000/api/v1/docs

Features:
- Interactive API testing
- Request/response examples
- Schema documentation
- Authentication testing

## Common Issues & Solutions

### Issue 1: Port Already in Use

```bash
# Error: Port 3000 is already in use

# Solution: Change port in .env
PORT=3001

# Or kill the process using the port
lsof -ti:3000 | xargs kill
```

### Issue 2: Database Connection Failed

```bash
# Error: Connection to database failed

# Solution: Check if PostgreSQL is running
docker-compose ps postgres

# Restart PostgreSQL
docker-compose restart postgres

# Check logs
docker-compose logs postgres
```

### Issue 3: Redis Connection Failed

```bash
# Solution: Check if Redis is running
docker-compose ps redis

# Restart Redis
docker-compose restart redis
```

### Issue 4: Amadeus API Error

```bash
# Error: Amadeus authentication failed

# Solution: Verify credentials in .env
# Make sure you're using test environment credentials
AMADEUS_ENVIRONMENT=test
```

## Testing

### Run Unit Tests
```bash
npm run test
```

### Run E2E Tests
```bash
npm run test:e2e
```

### Check Test Coverage
```bash
npm run test:cov
```

## Project Structure Quick Reference

```
src/
├── modules/
│   ├── auth/          # Authentication & JWT
│   ├── users/         # User management
│   ├── flights/       # Flight operations
│   ├── hotels/        # Hotel operations
│   ├── cars/          # Car rentals
│   ├── bookings/      # Unified bookings
│   ├── payments/      # Payment processing
│   ├── travelers/     # Traveler profiles
│   ├── destinations/  # Destination content
│   └── analytics/     # Analytics & insights
├── integrations/
│   └── amadeus/       # Amadeus API wrapper
├── common/            # Shared utilities
├── config/            # Configuration
└── database/          # Migrations & seeds
```

## Environment Modes

### Development Mode (Current)
```bash
npm run start:dev
```
- Hot reload enabled
- Debug logging
- Swagger UI available

### Production Mode
```bash
npm run build
npm run start:prod
```
- Optimized build
- Error-only logging
- Production configuration

### Debug Mode
```bash
npm run start:debug
```
- Debugger attached
- Port 9229 for debugging

## Using Docker for Everything

### Start All Services
```bash
# Start app, database, and cache
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Rebuild Application
```bash
docker-compose build app
docker-compose up -d app
```

## API Request Examples

### 1. Authentication

```bash
# Register
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!",
    "firstName": "Jane",
    "lastName": "Smith"
  }'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!"
  }'
```

### 2. Search Flights

```bash
curl -X POST http://localhost:3000/api/v1/flights/search \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "origin": "NYC",
    "destination": "LAX",
    "departureDate": "2025-03-15",
    "returnDate": "2025-03-22",
    "adults": 2,
    "cabinClass": "ECONOMY"
  }'
```

### 3. Search Hotels

```bash
curl -X POST http://localhost:3000/api/v1/hotels/search \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "cityCode": "NYC",
    "checkInDate": "2025-03-15",
    "checkOutDate": "2025-03-22",
    "adults": 2,
    "rooms": 1
  }'
```

### 4. Get My Bookings

```bash
curl -X GET http://localhost:3000/api/v1/bookings \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Performance Tips

1. **Enable Redis Caching**: Ensure Redis is running for optimal performance
2. **Connection Pooling**: Default settings optimized for development
3. **API Rate Limits**: Be aware of Amadeus test API limits
4. **Database Indexes**: Already configured in schema

## Security Checklist

- [x] Change default JWT secrets
- [x] Use strong passwords
- [x] Keep API credentials private
- [x] Enable CORS only for your domains
- [ ] Use HTTPS in production
- [ ] Enable rate limiting in production
- [ ] Setup API key rotation
- [ ] Configure firewall rules

## Getting Help

### Documentation
- **Main README**: `/Users/waelgbe/Downloads/NewGBE/README.md`
- **API Architecture**: `/Users/waelgbe/Downloads/NewGBE/API_ARCHITECTURE.md`
- **Database Schema**: `/Users/waelgbe/Downloads/NewGBE/DATABASE_SCHEMA.md`
- **Implementation Guide**: `/Users/waelgbe/Downloads/NewGBE/IMPLEMENTATION_GUIDE.md`
- **Architecture Summary**: `/Users/waelgbe/Downloads/NewGBE/ARCHITECTURE_SUMMARY.md`

### Logs
```bash
# Application logs
docker-compose logs -f app

# Database logs
docker-compose logs -f postgres

# Redis logs
docker-compose logs -f redis
```

### Health Check
```bash
curl http://localhost:3000/health
```

## Congratulations! 🎉

You now have a fully functional travel booking platform backend running locally!

**What you can do:**
- ✅ Search flights, hotels, and cars using Amadeus data
- ✅ Create and manage bookings
- ✅ Process payments with Stripe
- ✅ Manage user accounts and traveler profiles
- ✅ Access destination information and safety data

**Next Steps:**
1. Read the full documentation
2. Implement additional features
3. Write tests for your code
4. Deploy to production

Happy coding! 🚀
