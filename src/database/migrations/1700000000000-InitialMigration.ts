import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1700000000000 implements MigrationInterface {
  name = 'InitialMigration1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Users table
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "email" varchar(255) UNIQUE NOT NULL,
        "passwordHash" varchar(255) NOT NULL,
        "firstName" varchar(100) NOT NULL,
        "lastName" varchar(100) NOT NULL,
        "phone" varchar(20),
        "avatarUrl" varchar(500),
        "role" varchar(20) DEFAULT 'user',
        "status" varchar(20) DEFAULT 'active',
        "currency" varchar(3) DEFAULT 'USD',
        "language" varchar(5) DEFAULT 'en',
        "preferences" jsonb DEFAULT '{}',
        "emailVerified" boolean DEFAULT false,
        "lastLoginAt" timestamp,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Refresh tokens table
    await queryRunner.query(`
      CREATE TABLE "refresh_tokens" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "token" text NOT NULL,
        "expiresAt" timestamp NOT NULL,
        "revokedAt" timestamp,
        "createdAt" timestamp DEFAULT now()
      )
    `);

    // Travelers table
    await queryRunner.query(`
      CREATE TABLE "travelers" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "firstName" varchar(100) NOT NULL,
        "lastName" varchar(100) NOT NULL,
        "dateOfBirth" date,
        "gender" varchar(10),
        "email" varchar(255),
        "phone" varchar(20),
        "passportNumber" varchar(50),
        "passportCountry" varchar(3),
        "passportExpiry" date,
        "nationality" varchar(3),
        "frequentFlyerPrograms" jsonb,
        "specialRequirements" jsonb,
        "isPrimary" boolean DEFAULT false,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Bookings table
    await queryRunner.query(`
      CREATE TABLE "bookings" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "bookingReference" varchar(20) UNIQUE NOT NULL,
        "bookingType" varchar(20) NOT NULL,
        "relatedBookingId" uuid,
        "status" varchar(20) DEFAULT 'pending',
        "startDate" timestamp NOT NULL,
        "endDate" timestamp,
        "totalPrice" decimal(10,2) NOT NULL,
        "currency" varchar(3) NOT NULL,
        "details" jsonb,
        "travelers" jsonb,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Flight bookings table
    await queryRunner.query(`
      CREATE TABLE "flight_bookings" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "pnr" varchar(20),
        "status" varchar(20) DEFAULT 'pending',
        "totalPrice" decimal(10,2) NOT NULL,
        "currency" varchar(3) NOT NULL,
        "passengers" jsonb,
        "contactInfo" jsonb,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Flight segments table
    await queryRunner.query(`
      CREATE TABLE "flight_segments" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "bookingId" uuid NOT NULL REFERENCES "flight_bookings"("id") ON DELETE CASCADE,
        "flightNumber" varchar(10) NOT NULL,
        "airline" varchar(3) NOT NULL,
        "departureAirport" varchar(3) NOT NULL,
        "arrivalAirport" varchar(3) NOT NULL,
        "departureTime" timestamp NOT NULL,
        "arrivalTime" timestamp NOT NULL,
        "cabin" varchar(20),
        "segmentOrder" int DEFAULT 0
      )
    `);

    // Hotel bookings table
    await queryRunner.query(`
      CREATE TABLE "hotel_bookings" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "confirmationNumber" varchar(50),
        "hotelId" varchar(50) NOT NULL,
        "hotelName" varchar(255) NOT NULL,
        "checkIn" date NOT NULL,
        "checkOut" date NOT NULL,
        "nights" int NOT NULL,
        "guests" int NOT NULL,
        "totalPrice" decimal(10,2) NOT NULL,
        "currency" varchar(3) NOT NULL,
        "status" varchar(20) DEFAULT 'pending',
        "roomDetails" jsonb,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Car bookings table
    await queryRunner.query(`
      CREATE TABLE "car_bookings" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "confirmationNumber" varchar(50),
        "pickupLocation" varchar(100) NOT NULL,
        "dropoffLocation" varchar(100) NOT NULL,
        "pickupDate" timestamp NOT NULL,
        "dropoffDate" timestamp NOT NULL,
        "vehicleType" varchar(50),
        "totalPrice" decimal(10,2) NOT NULL,
        "currency" varchar(3) NOT NULL,
        "status" varchar(20) DEFAULT 'pending',
        "vendorInfo" jsonb,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Payments table
    await queryRunner.query(`
      CREATE TABLE "payments" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "bookingId" uuid,
        "bookingType" varchar(20),
        "amount" decimal(10,2) NOT NULL,
        "currency" varchar(3) NOT NULL,
        "stripePaymentIntentId" varchar(100),
        "status" varchar(20) DEFAULT 'pending',
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Refunds table
    await queryRunner.query(`
      CREATE TABLE "refunds" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "paymentId" uuid NOT NULL REFERENCES "payments"("id") ON DELETE CASCADE,
        "amount" decimal(10,2) NOT NULL,
        "reason" text,
        "stripeRefundId" varchar(100),
        "status" varchar(20) DEFAULT 'pending',
        "createdAt" timestamp DEFAULT now()
      )
    `);

    // Destinations table
    await queryRunner.query(`
      CREATE TABLE "destinations" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "code" varchar(10) UNIQUE NOT NULL,
        "name" varchar(255) NOT NULL,
        "country" varchar(100) NOT NULL,
        "description" text,
        "imageUrl" varchar(500),
        "latitude" decimal(10,8),
        "longitude" decimal(11,8),
        "timezone" varchar(50),
        "safetyScore" int,
        "safetyInfo" jsonb,
        "popularAttractions" jsonb,
        "weather" jsonb,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Search analytics table
    await queryRunner.query(`
      CREATE TABLE "search_analytics" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid REFERENCES "users"("id") ON DELETE SET NULL,
        "searchType" varchar(20) NOT NULL,
        "query" jsonb NOT NULL,
        "resultsCount" int DEFAULT 0,
        "createdAt" timestamp DEFAULT now()
      )
    `);

    // Price alerts table
    await queryRunner.query(`
      CREATE TABLE "price_alerts" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "alertType" varchar(20) NOT NULL,
        "origin" varchar(10),
        "destination" varchar(10),
        "targetPrice" decimal(10,2) NOT NULL,
        "currentPrice" decimal(10,2),
        "isActive" boolean DEFAULT true,
        "lastChecked" timestamp,
        "createdAt" timestamp DEFAULT now(),
        "updatedAt" timestamp DEFAULT now()
      )
    `);

    // Notifications table
    await queryRunner.query(`
      CREATE TABLE "notifications" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "type" varchar(50) NOT NULL,
        "title" varchar(255) NOT NULL,
        "message" text NOT NULL,
        "data" jsonb,
        "isRead" boolean DEFAULT false,
        "createdAt" timestamp DEFAULT now()
      )
    `);

    // Create indexes
    await queryRunner.query(`CREATE INDEX "idx_users_email" ON "users" ("email")`);
    await queryRunner.query(`CREATE INDEX "idx_refresh_tokens_userId" ON "refresh_tokens" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_travelers_userId" ON "travelers" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_bookings_userId" ON "bookings" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_bookings_status" ON "bookings" ("status")`);
    await queryRunner.query(`CREATE INDEX "idx_flight_bookings_userId" ON "flight_bookings" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_hotel_bookings_userId" ON "hotel_bookings" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_car_bookings_userId" ON "car_bookings" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_payments_userId" ON "payments" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_notifications_userId" ON "notifications" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_notifications_isRead" ON "notifications" ("isRead")`);
    await queryRunner.query(`CREATE INDEX "idx_price_alerts_userId" ON "price_alerts" ("userId")`);
    await queryRunner.query(`CREATE INDEX "idx_search_analytics_userId" ON "search_analytics" ("userId")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "notifications"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "price_alerts"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "search_analytics"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "destinations"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "refunds"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "payments"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "car_bookings"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "hotel_bookings"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "flight_segments"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "flight_bookings"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "bookings"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "travelers"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "refresh_tokens"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
  }
}
