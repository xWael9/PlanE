import { Injectable, Logger, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { AmadeusService } from '../amadeus.service';
import { RedisKeys, RedisTTL } from '../../../config/redis.config';
import { HotelSearchDto, HotelBookingDto } from '../dto/hotel.dto';

@Injectable()
export class AmadeusHotelService {
  private readonly logger = new Logger(AmadeusHotelService.name);

  constructor(
    private readonly amadeusService: AmadeusService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  /**
   * Search hotels by city
   */
  async searchHotelsByCity(searchDto: HotelSearchDto) {
    const cacheKey = `${RedisKeys.HOTEL_SEARCH}${JSON.stringify(searchDto)}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) {
        this.logger.debug('Returning cached hotel search results');
        return cached;
      }

      const client = this.amadeusService.getClient();
      const response = await client.shopping.hotelOffersSearch.get({
        cityCode: searchDto.cityCode,
        checkInDate: searchDto.checkInDate,
        checkOutDate: searchDto.checkOutDate,
        adults: searchDto.adults,
        roomQuantity: searchDto.rooms,
        radius: searchDto.radius,
        radiusUnit: 'KM',
        currency: searchDto.currency,
        ratings: searchDto.ratings?.join(','),
        amenities: searchDto.amenities?.join(','),
        priceRange: searchDto.priceRange,
        boardType: searchDto.boardType,
      });

      const result = {
        data: this.amadeusService.extractData(response),
        meta: this.amadeusService.extractMeta(response),
      };

      await this.cacheManager.set(cacheKey, result, RedisTTL.HOTEL_SEARCH);

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Search hotels by geographic coordinates
   */
  async searchHotelsByLocation(
    latitude: number,
    longitude: number,
    searchDto: Omit<HotelSearchDto, 'cityCode'>,
  ) {
    const cacheKey = `${RedisKeys.HOTEL_SEARCH}geo:${latitude}:${longitude}:${JSON.stringify(searchDto)}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.shopping.hotelOffersSearch.get({
        latitude,
        longitude,
        checkInDate: searchDto.checkInDate,
        checkOutDate: searchDto.checkOutDate,
        adults: searchDto.adults,
        roomQuantity: searchDto.rooms,
        radius: searchDto.radius,
        radiusUnit: 'KM',
        currency: searchDto.currency,
      });

      const result = {
        data: this.amadeusService.extractData(response),
        meta: this.amadeusService.extractMeta(response),
      };

      await this.cacheManager.set(cacheKey, result, RedisTTL.HOTEL_SEARCH);

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get hotel offers by hotel ID
   */
  async getHotelOffers(
    hotelId: string,
    checkInDate: string,
    checkOutDate: string,
    adults: number,
    roomQuantity: number = 1,
    currency: string = 'USD',
  ) {
    const cacheKey = `${RedisKeys.HOTEL_OFFER}${hotelId}:${checkInDate}:${checkOutDate}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.shopping.hotelOffersByHotel.get({
        hotelId,
        checkInDate,
        checkOutDate,
        adults,
        roomQuantity,
        currency,
      });

      const result = {
        data: this.amadeusService.extractData(response),
      };

      await this.cacheManager.set(cacheKey, result, RedisTTL.HOTEL_OFFERS);

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get detailed hotel information
   */
  async getHotelDetails(hotelIds: string[]) {
    const cacheKey = `hotel:details:${hotelIds.join(',')}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.referenceData.locations.hotels.byHotels.get({
        hotelIds: hotelIds.join(','),
      });

      const result = this.amadeusService.extractData(response);
      await this.cacheManager.set(cacheKey, result, RedisTTL.HOTEL_DETAILS);

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Book a hotel
   */
  async bookHotel(bookingDto: HotelBookingDto) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.booking.hotelBookings.post(
        JSON.stringify({
          data: {
            type: 'hotel-booking',
            guests: bookingDto.guests,
            payments: bookingDto.payments,
            rooms: bookingDto.rooms,
          },
        }),
      );

      const result = this.amadeusService.extractData(response);

      // Invalidate hotel search cache
      const pattern = `${RedisKeys.HOTEL_SEARCH}*`;
      // Note: In production, use Redis SCAN command for pattern deletion
      await this.cacheManager.reset();

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Get hotel ratings
   */
  async getHotelSentiment(hotelIds: string[]) {
    const cacheKey = `hotel:sentiment:${hotelIds.join(',')}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.ereputation.hotelSentiments.get({
        hotelIds: hotelIds.join(','),
      });

      const result = this.amadeusService.extractData(response);
      await this.cacheManager.set(cacheKey, result, 86400); // 24 hours

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Search hotels by GeoCode (more precise than city)
   */
  async searchHotelsByGeocode(
    latitude: number,
    longitude: number,
    radius: number = 5,
  ) {
    const cacheKey = `hotel:geocode:${latitude}:${longitude}:${radius}`;

    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;

      const client = this.amadeusService.getClient();
      const response = await client.referenceData.locations.hotels.byGeocode.get({
        latitude,
        longitude,
        radius,
        radiusUnit: 'KM',
      });

      const result = this.amadeusService.extractData(response);
      await this.cacheManager.set(cacheKey, result, 86400); // 24 hours

      return result;
    } catch (error) {
      this.amadeusService.handleAmadeusError(error);
    }
  }
}
