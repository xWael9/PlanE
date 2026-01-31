# PlanE Database Schema Design

## PostgreSQL Database Schema

### Overview
The database is designed with normalization, proper indexing, audit trails, and scalability in mind.

## Tables

### 1. Users & Authentication

#### users
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    nationality VARCHAR(3), -- ISO 3166-1 alpha-3
    role VARCHAR(20) NOT NULL DEFAULT 'customer', -- customer, agent, admin
    status VARCHAR(20) NOT NULL DEFAULT 'active', -- active, suspended, deleted
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    deleted_at TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_role ON users(role);
```

#### refresh_tokens
```sql
CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(500) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    revoked_at TIMESTAMP
);

CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens(token);
```

### 2. Traveler Profiles

#### travelers
```sql
CREATE TABLE travelers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100),
    date_of_birth DATE NOT NULL,
    gender VARCHAR(10), -- M, F, X
    nationality VARCHAR(3) NOT NULL, -- ISO 3166-1 alpha-3
    passport_number VARCHAR(50),
    passport_expiry DATE,
    passport_issuing_country VARCHAR(3),
    national_id VARCHAR(50),
    known_traveler_number VARCHAR(50), -- TSA PreCheck, etc.
    redress_number VARCHAR(50),
    frequent_flyer_programs JSONB DEFAULT '[]',
    meal_preferences JSONB DEFAULT '[]',
    seat_preferences JSONB DEFAULT '{}',
    special_assistance JSONB DEFAULT '[]',
    emergency_contact JSONB,
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    deleted_at TIMESTAMP
);

CREATE INDEX idx_travelers_user_id ON travelers(user_id);
CREATE INDEX idx_travelers_passport ON travelers(passport_number);
```

### 3. Flights

#### flight_searches
```sql
CREATE TABLE flight_searches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    origin VARCHAR(3) NOT NULL, -- IATA airport code
    destination VARCHAR(3) NOT NULL,
    departure_date DATE NOT NULL,
    return_date DATE,
    adults INTEGER NOT NULL DEFAULT 1,
    children INTEGER DEFAULT 0,
    infants INTEGER DEFAULT 0,
    cabin_class VARCHAR(20), -- ECONOMY, PREMIUM_ECONOMY, BUSINESS, FIRST
    non_stop BOOLEAN DEFAULT FALSE,
    currency VARCHAR(3) DEFAULT 'USD',
    search_params JSONB,
    results_count INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_flight_searches_user_id ON flight_searches(user_id);
CREATE INDEX idx_flight_searches_route ON flight_searches(origin, destination);
CREATE INDEX idx_flight_searches_date ON flight_searches(departure_date);
```

#### flight_bookings
```sql
CREATE TABLE flight_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    amadeus_pnr VARCHAR(50) UNIQUE, -- Amadeus Passenger Name Record
    airline_pnr VARCHAR(50), -- Airline confirmation code
    origin VARCHAR(3) NOT NULL,
    destination VARCHAR(3) NOT NULL,
    departure_datetime TIMESTAMP NOT NULL,
    arrival_datetime TIMESTAMP NOT NULL,
    flight_data JSONB NOT NULL, -- Complete flight details
    passengers JSONB NOT NULL, -- Passenger details
    ancillaries JSONB DEFAULT '[]', -- Baggage, meals, seats, etc.
    ticket_numbers JSONB DEFAULT '[]',
    status VARCHAR(30) NOT NULL, -- pending, confirmed, ticketed, cancelled
    total_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_flight_bookings_booking_id ON flight_bookings(booking_id);
CREATE INDEX idx_flight_bookings_amadeus_pnr ON flight_bookings(amadeus_pnr);
CREATE INDEX idx_flight_bookings_status ON flight_bookings(status);
CREATE INDEX idx_flight_bookings_departure ON flight_bookings(departure_datetime);
```

#### flight_segments
```sql
CREATE TABLE flight_segments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    flight_booking_id UUID NOT NULL REFERENCES flight_bookings(id) ON DELETE CASCADE,
    segment_number INTEGER NOT NULL,
    carrier_code VARCHAR(3) NOT NULL, -- IATA airline code
    flight_number VARCHAR(10) NOT NULL,
    aircraft_code VARCHAR(10),
    origin VARCHAR(3) NOT NULL,
    destination VARCHAR(3) NOT NULL,
    departure_datetime TIMESTAMP NOT NULL,
    arrival_datetime TIMESTAMP NOT NULL,
    departure_terminal VARCHAR(10),
    arrival_terminal VARCHAR(10),
    duration_minutes INTEGER,
    cabin_class VARCHAR(20),
    booking_class VARCHAR(5),
    fare_basis VARCHAR(20),
    baggage_allowance JSONB,
    status VARCHAR(20), -- scheduled, delayed, cancelled, departed, arrived
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_flight_segments_booking_id ON flight_segments(flight_booking_id);
CREATE INDEX idx_flight_segments_flight ON flight_segments(carrier_code, flight_number);
CREATE INDEX idx_flight_segments_route ON flight_segments(origin, destination);
```

### 4. Hotels

#### hotel_searches
```sql
CREATE TABLE hotel_searches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    city_code VARCHAR(3), -- IATA city code
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    radius INTEGER, -- in km
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    adults INTEGER NOT NULL DEFAULT 1,
    rooms INTEGER DEFAULT 1,
    currency VARCHAR(3) DEFAULT 'USD',
    amenities JSONB DEFAULT '[]',
    search_params JSONB,
    results_count INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_hotel_searches_user_id ON hotel_searches(user_id);
CREATE INDEX idx_hotel_searches_city ON hotel_searches(city_code);
CREATE INDEX idx_hotel_searches_dates ON hotel_searches(check_in_date, check_out_date);
```

#### hotel_bookings
```sql
CREATE TABLE hotel_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    amadeus_booking_id VARCHAR(100) UNIQUE,
    hotel_id VARCHAR(100) NOT NULL, -- Amadeus hotel ID
    hotel_name VARCHAR(255) NOT NULL,
    hotel_address JSONB NOT NULL,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    nights INTEGER NOT NULL,
    room_type VARCHAR(100) NOT NULL,
    room_description TEXT,
    guests JSONB NOT NULL,
    special_requests TEXT,
    cancellation_policy JSONB,
    status VARCHAR(30) NOT NULL, -- pending, confirmed, checked_in, checked_out, cancelled
    total_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    hotel_data JSONB, -- Complete hotel offer details
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_hotel_bookings_booking_id ON hotel_bookings(booking_id);
CREATE INDEX idx_hotel_bookings_amadeus_id ON hotel_bookings(amadeus_booking_id);
CREATE INDEX idx_hotel_bookings_dates ON hotel_bookings(check_in_date, check_out_date);
CREATE INDEX idx_hotel_bookings_status ON hotel_bookings(status);
```

### 5. Car Rentals

#### car_searches
```sql
CREATE TABLE car_searches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    pickup_location VARCHAR(3) NOT NULL, -- IATA code
    dropoff_location VARCHAR(3) NOT NULL,
    pickup_datetime TIMESTAMP NOT NULL,
    dropoff_datetime TIMESTAMP NOT NULL,
    driver_age INTEGER,
    currency VARCHAR(3) DEFAULT 'USD',
    search_params JSONB,
    results_count INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_car_searches_user_id ON car_searches(user_id);
CREATE INDEX idx_car_searches_location ON car_searches(pickup_location);
```

#### car_bookings
```sql
CREATE TABLE car_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    amadeus_booking_id VARCHAR(100) UNIQUE,
    provider VARCHAR(100) NOT NULL, -- Rental company
    vehicle_category VARCHAR(50) NOT NULL,
    vehicle_description TEXT,
    pickup_location VARCHAR(3) NOT NULL,
    dropoff_location VARCHAR(3) NOT NULL,
    pickup_datetime TIMESTAMP NOT NULL,
    dropoff_datetime TIMESTAMP NOT NULL,
    pickup_address JSONB,
    dropoff_address JSONB,
    driver_info JSONB NOT NULL,
    additional_drivers JSONB DEFAULT '[]',
    extras JSONB DEFAULT '[]', -- GPS, child seat, insurance, etc.
    status VARCHAR(30) NOT NULL, -- pending, confirmed, picked_up, returned, cancelled
    total_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    car_data JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_car_bookings_booking_id ON car_bookings(booking_id);
CREATE INDEX idx_car_bookings_amadeus_id ON car_bookings(amadeus_booking_id);
CREATE INDEX idx_car_bookings_status ON car_bookings(status);
```

### 6. Unified Bookings

#### bookings
```sql
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id),
    booking_reference VARCHAR(20) UNIQUE NOT NULL, -- User-facing booking ID
    booking_type VARCHAR(20) NOT NULL, -- flight, hotel, car, package
    status VARCHAR(30) NOT NULL, -- pending, confirmed, cancelled, completed
    total_amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    payment_status VARCHAR(30) NOT NULL, -- pending, paid, refunded, failed
    payment_method VARCHAR(50),
    contact_email VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(20),
    special_requests TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    cancelled_at TIMESTAMP,
    cancellation_reason TEXT
);

CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_reference ON bookings(booking_reference);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_type ON bookings(booking_type);
CREATE INDEX idx_bookings_created_at ON bookings(created_at);
```

#### booking_travelers
```sql
CREATE TABLE booking_travelers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    traveler_id UUID REFERENCES travelers(id),
    traveler_type VARCHAR(20) NOT NULL, -- adult, child, infant
    traveler_data JSONB NOT NULL, -- Snapshot of traveler info
    seat_assignments JSONB DEFAULT '[]',
    meal_preferences JSONB DEFAULT '[]',
    special_services JSONB DEFAULT '[]',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_booking_travelers_booking_id ON booking_travelers(booking_id);
CREATE INDEX idx_booking_travelers_traveler_id ON booking_travelers(traveler_id);
```

### 7. Payments

#### payments
```sql
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id),
    user_id UUID NOT NULL REFERENCES users(id),
    payment_intent_id VARCHAR(255), -- Stripe payment intent ID
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    payment_method VARCHAR(50) NOT NULL, -- card, paypal, bank_transfer
    payment_provider VARCHAR(50) NOT NULL, -- stripe, paypal, etc.
    status VARCHAR(30) NOT NULL, -- pending, processing, succeeded, failed, refunded
    failure_reason TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_intent_id ON payments(payment_intent_id);
```

#### refunds
```sql
CREATE TABLE refunds (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    payment_id UUID NOT NULL REFERENCES payments(id),
    booking_id UUID NOT NULL REFERENCES bookings(id),
    refund_id VARCHAR(255), -- Stripe refund ID
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    reason VARCHAR(100),
    status VARCHAR(30) NOT NULL, -- pending, processing, succeeded, failed
    processed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_refunds_payment_id ON refunds(payment_id);
CREATE INDEX idx_refunds_booking_id ON refunds(booking_id);
```

### 8. Reference Data

#### airports
```sql
CREATE TABLE airports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    iata_code VARCHAR(3) UNIQUE NOT NULL,
    icao_code VARCHAR(4) UNIQUE,
    name VARCHAR(255) NOT NULL,
    city_name VARCHAR(100) NOT NULL,
    city_code VARCHAR(3),
    country_code VARCHAR(2) NOT NULL, -- ISO 3166-1 alpha-2
    timezone VARCHAR(50),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    elevation INTEGER,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_airports_iata ON airports(iata_code);
CREATE INDEX idx_airports_city ON airports(city_code);
CREATE INDEX idx_airports_country ON airports(country_code);
```

#### airlines
```sql
CREATE TABLE airlines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    iata_code VARCHAR(3) UNIQUE NOT NULL,
    icao_code VARCHAR(4) UNIQUE,
    name VARCHAR(255) NOT NULL,
    country_code VARCHAR(2),
    alliance VARCHAR(50), -- Star Alliance, SkyTeam, oneworld
    logo_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_airlines_iata ON airlines(iata_code);
CREATE INDEX idx_airlines_alliance ON airlines(alliance);
```

#### aircraft
```sql
CREATE TABLE aircraft (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    iata_code VARCHAR(10) UNIQUE NOT NULL,
    icao_code VARCHAR(10),
    name VARCHAR(255) NOT NULL,
    manufacturer VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_aircraft_iata ON aircraft(iata_code);
```

### 9. Destination Content

#### destinations
```sql
CREATE TABLE destinations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    city_code VARCHAR(3) UNIQUE,
    city_name VARCHAR(100) NOT NULL,
    country_code VARCHAR(2) NOT NULL,
    country_name VARCHAR(100) NOT NULL,
    description TEXT,
    best_time_to_visit VARCHAR(100),
    currency VARCHAR(3),
    language VARCHAR(50),
    timezone VARCHAR(50),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    image_url VARCHAR(500),
    attractions JSONB DEFAULT '[]',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_destinations_city_code ON destinations(city_code);
CREATE INDEX idx_destinations_country ON destinations(country_code);
```

#### safety_information
```sql
CREATE TABLE safety_information (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    country_code VARCHAR(2) UNIQUE NOT NULL,
    risk_level VARCHAR(20), -- low, medium, high, extreme
    health_alerts JSONB DEFAULT '[]',
    travel_advisories JSONB DEFAULT '[]',
    vaccination_requirements JSONB DEFAULT '[]',
    visa_requirements JSONB DEFAULT '{}',
    emergency_numbers JSONB,
    last_updated TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_safety_country ON safety_information(country_code);
CREATE INDEX idx_safety_risk_level ON safety_information(risk_level);
```

### 10. Analytics & Insights

#### search_analytics
```sql
CREATE TABLE search_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    search_type VARCHAR(20) NOT NULL, -- flight, hotel, car
    search_params JSONB NOT NULL,
    results_count INTEGER,
    conversion BOOLEAN DEFAULT FALSE, -- Did it lead to a booking?
    booking_id UUID REFERENCES bookings(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_search_analytics_user_id ON search_analytics(user_id);
CREATE INDEX idx_search_analytics_type ON search_analytics(search_type);
CREATE INDEX idx_search_analytics_conversion ON search_analytics(conversion);
CREATE INDEX idx_search_analytics_created_at ON search_analytics(created_at);
```

#### price_alerts
```sql
CREATE TABLE price_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id),
    alert_type VARCHAR(20) NOT NULL, -- flight, hotel
    route_origin VARCHAR(3),
    route_destination VARCHAR(3),
    departure_date DATE,
    target_price DECIMAL(10, 2),
    currency VARCHAR(3),
    alert_params JSONB,
    is_active BOOLEAN DEFAULT TRUE,
    last_checked TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP
);

CREATE INDEX idx_price_alerts_user_id ON price_alerts(user_id);
CREATE INDEX idx_price_alerts_active ON price_alerts(is_active);
CREATE INDEX idx_price_alerts_route ON price_alerts(route_origin, route_destination);
```

### 11. Notifications

#### notifications
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id),
    type VARCHAR(50) NOT NULL, -- email, sms, push
    category VARCHAR(50) NOT NULL, -- booking_confirmation, flight_update, price_alert
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB,
    status VARCHAR(20) NOT NULL, -- pending, sent, failed
    sent_at TIMESTAMP,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_status ON notifications(status);
CREATE INDEX idx_notifications_category ON notifications(category);
```

### 12. Audit Logs

#### audit_logs
```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    entity_type VARCHAR(50) NOT NULL, -- booking, payment, user, etc.
    entity_id UUID NOT NULL,
    action VARCHAR(50) NOT NULL, -- create, update, delete, cancel
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);
```

## Database Functions & Triggers

### Update timestamp trigger
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at column
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_travelers_updated_at BEFORE UPDATE ON travelers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_flight_bookings_updated_at BEFORE UPDATE ON flight_bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_hotel_bookings_updated_at BEFORE UPDATE ON hotel_bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_car_bookings_updated_at BEFORE UPDATE ON car_bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### Generate booking reference
```sql
CREATE OR REPLACE FUNCTION generate_booking_reference()
RETURNS TEXT AS $$
DECLARE
    chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    result TEXT := '';
    i INTEGER;
BEGIN
    FOR i IN 1..8 LOOP
        result := result || substr(chars, (random() * (length(chars) - 1) + 1)::INTEGER, 1);
    END LOOP;
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate booking reference
CREATE OR REPLACE FUNCTION set_booking_reference()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.booking_reference IS NULL THEN
        NEW.booking_reference := generate_booking_reference();
        
        -- Ensure uniqueness
        WHILE EXISTS (SELECT 1 FROM bookings WHERE booking_reference = NEW.booking_reference) LOOP
            NEW.booking_reference := generate_booking_reference();
        END LOOP;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_booking_reference_trigger
    BEFORE INSERT ON bookings
    FOR EACH ROW
    EXECUTE FUNCTION set_booking_reference();
```

## Indexes Summary

Performance indexes are created on:
- All foreign keys
- Frequently queried columns (status, dates, codes)
- Search parameters (origin, destination, dates)
- User identification (email, phone)
- Reference lookups (IATA codes, booking references)

## Data Retention Policy

- Active bookings: Indefinite
- Completed bookings: 7 years (regulatory compliance)
- Search history: 2 years
- Analytics data: 5 years
- Audit logs: 7 years
- Soft-deleted records: 90 days before permanent deletion
