import api from './api';

export interface Booking {
  id: string;
  bookingReference: string;
  bookingType: 'flight' | 'hotel' | 'car' | 'package';
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  startDate: string;
  endDate?: string;
  totalPrice: number;
  currency: string;
  details?: Record<string, unknown>;
  travelers?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface BookingFilters {
  status?: string;
  type?: string;
  page?: number;
  limit?: number;
}

export interface BookingListResponse {
  bookings: Booking[];
  total: number;
  page: number;
  limit: number;
}

export interface BookingStats {
  total: number;
  completed: number;
  cancelled: number;
  pending: number;
}

export const bookingsService = {
  async getBookings(filters?: BookingFilters): Promise<BookingListResponse> {
    const response = await api.get<BookingListResponse>('/bookings', { params: filters });
    return response.data;
  },

  async getBookingById(id: string): Promise<Booking> {
    const response = await api.get<Booking>(`/bookings/${id}`);
    return response.data;
  },

  async getBookingByReference(reference: string): Promise<Booking> {
    const response = await api.get<Booking>(`/bookings/reference/${reference}`);
    return response.data;
  },

  async getUpcomingBookings(): Promise<Booking[]> {
    const response = await api.get<Booking[]>('/bookings/upcoming');
    return response.data;
  },

  async getBookingStats(): Promise<BookingStats> {
    const response = await api.get<BookingStats>('/bookings/stats');
    return response.data;
  },

  async cancelBooking(id: string): Promise<Booking> {
    const response = await api.delete<Booking>(`/bookings/${id}`);
    return response.data;
  },
};

export default bookingsService;
