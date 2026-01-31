import api from './api';

export interface Destination {
  id: string;
  code: string;
  name: string;
  country: string;
  description?: string;
  imageUrl?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
  safetyScore?: number;
  safetyInfo?: Record<string, unknown>;
  popularAttractions?: Array<{ name: string; description?: string }>;
  weather?: Record<string, unknown>;
}

export interface DestinationSearchParams {
  query?: string;
  country?: string;
  limit?: number;
  offset?: number;
}

export interface DestinationSearchResponse {
  data: Destination[];
  total: number;
  limit: number;
  offset: number;
}

export const destinationsService = {
  async searchDestinations(params: DestinationSearchParams): Promise<DestinationSearchResponse> {
    const response = await api.get<DestinationSearchResponse>('/destinations/search', { params });
    return response.data;
  },

  async getPopularDestinations(limit?: number): Promise<Destination[]> {
    const response = await api.get<Destination[]>('/destinations/popular', {
      params: { limit },
    });
    return response.data;
  },

  async getDestinationById(id: string): Promise<Destination> {
    const response = await api.get<Destination>(`/destinations/${id}`);
    return response.data;
  },

  async getSafetyInfo(id: string) {
    const response = await api.get(`/destinations/${id}/safety`);
    return response.data;
  },

  async getWeather(id: string) {
    const response = await api.get(`/destinations/${id}/weather`);
    return response.data;
  },

  async getAttractions(id: string) {
    const response = await api.get(`/destinations/${id}/attractions`);
    return response.data;
  },
};

export default destinationsService;
