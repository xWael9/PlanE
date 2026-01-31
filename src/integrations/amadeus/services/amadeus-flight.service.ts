import { Injectable, Logger, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { AmadeusService } from '../amadeus.service';
import { RedisKeys, RedisTTL } from '../../../config/redis.config';
import {
  FlightSearchDto,
  FlightOfferPricingDto,
  FlightOrderDto,
  SeatMapDto,
} from '../dto/flight.dto';

@Injectable()
export class AmadeusFlightService {
  private readonly logger = new Logger(AmadeusFlightService.name);

  constructor(
    private readonly amadeusService: AmadeusService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  /**
   * Search for flight offers
   */
  async searchFlights(searchDto: FlightSearchDto) {
    const cacheKey = `${RedisKeys.FLIGHT_SEARCH}${JSON.stringify(searchDto)}`;

    // Try to get from cache, but don't fail if cache is not working
    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) {
        this.logger.debug('Returning cached flight search results');
        return cached;
      }
    } catch (cacheError) {
      this.logger.warn('Cache read failed, proceeding without cache');
    }

    try {
      // Call Amadeus API
      const client = this.amadeusService.getClient();
      const response = await client.shopping.flightOffersSearch.get({
        originLocationCode: searchDto.origin,
        destinationLocationCode: searchDto.destination,
        departureDate: searchDto.departureDate,
        returnDate: searchDto.returnDate,
        adults: searchDto.adults,
        children: searchDto.children,
        infants: searchDto.infants,
        travelClass: searchDto.cabinClass,
        nonStop: searchDto.nonStop,
        currencyCode: searchDto.currency,
        max: searchDto.maxResults || 50,
      });

      const result = {
        data: this.amadeusService.extractData(response),
        meta: this.amadeusService.extractMeta(response),
        dictionaries: this.amadeusService.extractDictionaries(response),
      };

      // Try to cache the result, but don't fail if cache is not working
      try {
        await this.cacheManager.set(cacheKey, result, RedisTTL.FLIGHT_SEARCH);
      } catch (cacheError) {
        this.logger.warn('Cache write failed');
      }

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Search for flights by available dates
   */
  async searchFlightDates(origin: string, destination: string) {
    const cacheKey = `${RedisKeys.FLIGHT_SEARCH}dates:${origin}:${destination}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.shopping.flightDates.get({
        origin,
        destination,
      });

      const result = this.amadeusService.extractData(response);
      await this.cacheManager.set(cacheKey, result, RedisTTL.FLIGHT_SEARCH);

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get detailed pricing for specific flight offers
   */
  async priceFlightOffers(pricingDto: FlightOfferPricingDto) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.shopping.flightOffers.pricing.post(
        JSON.stringify({
          data: {
            type: 'flight-offers-pricing',
            flightOffers: pricingDto.flightOffers,
          },
        }),
      );

      return {
        data: this.amadeusService.extractData(response),
        dictionaries: this.amadeusService.extractDictionaries(response),
      };
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Create a flight order (booking)
   */
  async createFlightOrder(orderDto: FlightOrderDto) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.booking.flightOrders.post(
        JSON.stringify({
          data: {
            type: 'flight-order',
            flightOffers: orderDto.flightOffers,
            travelers: orderDto.travelers,
            remarks: orderDto.remarks,
            ticketingAgreement: orderDto.ticketingAgreement,
            contacts: orderDto.contacts,
          },
        }),
      );

      const result = this.amadeusService.extractData(response);

      // Invalidate search cache after booking
      await this.cacheManager.reset();

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Retrieve flight order by ID
   */
  async getFlightOrder(orderId: string) {
    const cacheKey = `${RedisKeys.BOOKING}flight:${orderId}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.booking.flightOrder(orderId).get();

      const result = this.amadeusService.extractData(response);
      await this.cacheManager.set(cacheKey, result, 3600); // 1 hour

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Cancel a flight order
   */
  async cancelFlightOrder(orderId: string) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.booking.flightOrder(orderId).delete();

      // Clear cache
      const cacheKey = `${RedisKeys.BOOKING}flight:${orderId}`;
      await this.cacheManager.del(cacheKey);

      return this.amadeusService.extractData(response);
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get seat maps for a flight
   */
  async getSeatMaps(seatMapDto: SeatMapDto) {
    const cacheKey = `${RedisKeys.FLIGHT_SEARCH}seatmap:${JSON.stringify(seatMapDto)}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.shopping.seatmaps.post(
        JSON.stringify({
          data: seatMapDto.flightOffers,
        }),
      );

      const result = {
        data: this.amadeusService.extractData(response),
        dictionaries: this.amadeusService.extractDictionaries(response),
      };

      await this.cacheManager.set(cacheKey, result, RedisTTL.SEAT_MAPS);

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get flight status by flight number and date
   */
  async getFlightStatus(
    carrierCode: string,
    flightNumber: string,
    scheduledDepartureDate: string,
  ) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.schedule.flights.get({
        carrierCode,
        flightNumber,
        scheduledDepartureDate,
      });

      return this.amadeusService.extractData(response);
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get branded fares (upsell opportunities)
   */
  async getBrandedFares(searchDto: FlightSearchDto) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.shopping.flightOffersSearch.get({
        originLocationCode: searchDto.origin,
        destinationLocationCode: searchDto.destination,
        departureDate: searchDto.departureDate,
        adults: searchDto.adults,
        returnDate: searchDto.returnDate,
        // Enable branded fares in the search
        currencyCode: searchDto.currency,
      });

      return {
        data: this.amadeusService.extractData(response),
        dictionaries: this.amadeusService.extractDictionaries(response),
      };
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get flight delay prediction
   */
  async getFlightDelayPrediction(
    originLocationCode: string,
    destinationLocationCode: string,
    departureDate: string,
    departureTime: string,
    arrivalDate: string,
    arrivalTime: string,
    aircraftCode: string,
    carrierCode: string,
    flightNumber: string,
    duration: string,
  ) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.travel.predictions.flightDelay.get({
        originLocationCode,
        destinationLocationCode,
        departureDate,
        departureTime,
        arrivalDate,
        arrivalTime,
        aircraftCode,
        carrierCode,
        flightNumber,
        duration,
      });

      return this.amadeusService.extractData(response);
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get flight price analysis
   */
  async getFlightPriceAnalysis(
    origin: string,
    destination: string,
    departureDate: string,
  ) {
    const cacheKey = `flight:price-analysis:${origin}:${destination}:${departureDate}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.analytics.itineraryPriceMetrics.get({
        originIataCode: origin,
        destinationIataCode: destination,
        departureDate,
      });

      const result = this.amadeusService.extractData(response);
      await this.cacheManager.set(cacheKey, result, 3600); // 1 hour

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }
}
