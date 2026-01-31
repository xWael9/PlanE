import api from './api';

export interface HotelSearchParams {
  cityCode: string;
  checkInDate: string;
  checkOutDate: string;
  adults?: number;
  roomQuantity?: number;
  radius?: number;
  radiusUnit?: 'KM' | 'MILE';
  ratings?: string; // comma separated: "3,4,5"
  priceRange?: string; // "100-300"
  currency?: string;
}

export interface HotelSearchByLocationParams {
  latitude: number;
  longitude: number;
  radius?: number;
  radiusUnit?: 'KM' | 'MILE';
  checkInDate?: string;
  checkOutDate?: string;
}

export interface Hotel {
  hotelId: string;
  name: string;
  rating?: number;
  address?: {
    lines?: string[];
    cityName?: string;
    countryCode?: string;
  };
  geoCode?: {
    latitude: number;
    longitude: number;
  };
  amenities?: string[];
  media?: Array<{
    uri: string;
    category?: string;
  }>;
}

export interface HotelOffer {
  id: string;
  hotel: Hotel;
  available: boolean;
  offers: Array<{
    id: string;
    checkInDate: string;
    checkOutDate: string;
    room: {
      type: string;
      typeEstimated?: {
        category?: string;
        beds?: number;
        bedType?: string;
      };
      description?: { text?: string; lang?: string };
    };
    guests?: {
      adults: number;
      childAges?: number[];
    };
    price: {
      currency: string;
      total: string;
      base?: string;
      taxes?: Array<{ code: string; amount: string }>;
    };
    policies?: {
      cancellation?: { type?: string; amount?: string; deadline?: string };
      guarantee?: { acceptedPayments?: { creditCards?: string[] } };
    };
  }>;
}

export interface HotelSearchResponse {
  data: HotelOffer[];
  meta: {
    count: number;
  };
}

export const hotelsService = {
  async searchHotels(params: HotelSearchParams): Promise<HotelSearchResponse> {
    const response = await api.get<HotelSearchResponse>('/hotels/search', { params });
    return response.data;
  },

  async searchHotelsByLocation(params: HotelSearchByLocationParams) {
    const response = await api.get('/hotels/search/location', { params });
    return response.data;
  },

  async getHotelOffers(hotelIds: string[], checkInDate: string, checkOutDate: string, adults?: number) {
    const response = await api.get('/hotels/offers', {
      params: {
        hotelIds: hotelIds.join(','),
        checkInDate,
        checkOutDate,
        adults: adults || 1,
      },
    });
    return response.data;
  },

  async getOfferDetails(offerId: string) {
    const response = await api.get(`/hotels/offers/${offerId}`);
    return response.data;
  },

  async bookHotel(
    offerId: string,
    guests: Array<{
      name: { title: string; firstName: string; lastName: string };
      contact: {
        phone: string;
        email: string;
      };
    }>,
    payment: {
      cardNumber: string;
      expiryDate: string;
      holderName: string;
    }
  ) {
    const response = await api.post('/hotels/book', {
      offerId,
      guests,
      payment,
    });
    return response.data;
  },

  async getBookings() {
    const response = await api.get('/hotels/bookings');
    return response.data;
  },

  async getBookingById(id: string) {
    const response = await api.get(`/hotels/bookings/${id}`);
    return response.data;
  },
};

export default hotelsService;
