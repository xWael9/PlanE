import api from './api';

export interface FlightSearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  adults?: number;
  children?: number;
  infants?: number;
  travelClass?: 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';
  nonStop?: boolean;
  currency?: string;
  maxPrice?: number;
}

export interface FlightOffer {
  id: string;
  source: string;
  instantTicketingRequired: boolean;
  nonHomogeneous: boolean;
  oneWay: boolean;
  lastTicketingDate: string;
  numberOfBookableSeats: number;
  itineraries: Array<{
    duration: string;
    segments: Array<{
      departure: {
        iataCode: string;
        terminal?: string;
        at: string;
      };
      arrival: {
        iataCode: string;
        terminal?: string;
        at: string;
      };
      carrierCode: string;
      number: string;
      aircraft: { code: string };
      operating?: { carrierCode: string };
      duration: string;
      numberOfStops: number;
    }>;
  }>;
  price: {
    currency: string;
    total: string;
    base: string;
    fees?: Array<{ amount: string; type: string }>;
    grandTotal: string;
  };
  pricingOptions: {
    fareType: string[];
    includedCheckedBagsOnly: boolean;
  };
  validatingAirlineCodes: string[];
  travelerPricings: Array<{
    travelerId: string;
    fareOption: string;
    travelerType: string;
    price: {
      currency: string;
      total: string;
      base: string;
    };
    fareDetailsBySegment: Array<{
      segmentId: string;
      cabin: string;
      fareBasis: string;
      class: string;
      includedCheckedBags?: { weight?: number; weightUnit?: string; quantity?: number };
    }>;
  }>;
}

export interface FlightSearchResponse {
  data: FlightOffer[];
  meta: {
    count: number;
  };
  dictionaries?: {
    carriers: Record<string, string>;
    aircraft: Record<string, string>;
    currencies: Record<string, string>;
  };
}

export const flightsService = {
  async searchFlights(params: FlightSearchParams): Promise<FlightSearchResponse> {
    const response = await api.post<FlightSearchResponse>('/flights/search', {
      origin: params.origin,
      destination: params.destination,
      departureDate: params.departureDate,
      returnDate: params.returnDate,
      adults: params.adults || 1,
      children: params.children,
      infants: params.infants,
      travelClass: params.travelClass,
      nonStop: params.nonStop,
      currencyCode: params.currency,
      maxPrice: params.maxPrice,
    });
    return response.data;
  },

  async getFlightOfferPrice(offers: FlightOffer[]) {
    const response = await api.post('/flights/price', { flightOffers: offers });
    return response.data;
  },

  async bookFlight(
    offer: FlightOffer,
    travelers: Array<{
      id: string;
      dateOfBirth: string;
      name: { firstName: string; lastName: string };
      gender: 'MALE' | 'FEMALE';
      contact: {
        emailAddress: string;
        phones: Array<{ deviceType: string; countryCallingCode: string; number: string }>;
      };
      documents?: Array<{
        documentType: string;
        birthPlace?: string;
        issuanceLocation?: string;
        issuanceDate?: string;
        number: string;
        expiryDate: string;
        issuanceCountry: string;
        validityCountry?: string;
        nationality: string;
        holder: boolean;
      }>;
    }>,
    contact: {
      emailAddress: string;
      phones: Array<{ deviceType: string; countryCallingCode: string; number: string }>;
    }
  ) {
    const response = await api.post('/flights/book', {
      flightOffer: offer,
      travelers,
      contact,
    });
    return response.data;
  },

  async getBookings() {
    const response = await api.get('/flights/bookings');
    return response.data;
  },

  async getBookingById(id: string) {
    const response = await api.get(`/flights/bookings/${id}`);
    return response.data;
  },
};

export default flightsService;
