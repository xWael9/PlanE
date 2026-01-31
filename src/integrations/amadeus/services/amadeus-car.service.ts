import { Injectable, Logger } from '@nestjs/common';
import { AmadeusService } from '../amadeus.service';

@Injectable()
export class AmadeusCarService {
  private readonly logger = new Logger(AmadeusCarService.name);

  constructor(private readonly amadeusService: AmadeusService) {}

  /**
   * Search for rental cars
   */
  async searchCars(params: {
    pickupLocation: string;
    dropoffLocation?: string;
    pickupDate: string;
    dropoffDate: string;
    driverAge?: number;
    currency?: string;
  }) {
    try {
      const client = this.amadeusService.getClient();

      // Note: Amadeus car rental API might require specific setup
      // This is a placeholder implementation
      const response = await client.shopping.transferOffers.post(
        JSON.stringify({
          startLocationCode: params.pickupLocation,
          endLocationCode: params.dropoffLocation || params.pickupLocation,
          startDateTime: params.pickupDate,
          endDateTime: params.dropoffDate,
          passengers: 1,
        })
      );

      return {
        data: this.amadeusService.extractData(response),
        meta: this.amadeusService.extractMeta(response),
      };
    } catch (error) {
      this.logger.error('Car search failed', error);
      // Return empty results instead of throwing for unavailable API
      return { data: [], meta: { count: 0 } };
    }
  }

  /**
   * Get car rental offer details
   */
  async getCarOfferDetails(offerId: string) {
    try {
      const client = this.amadeusService.getClient();
      const response = await client.shopping.transferOffers.get({
        offerId,
      });

      return {
        data: this.amadeusService.extractData(response),
      };
    } catch (error) {
      this.logger.error('Car offer details failed', error);
      this.amadeusService.handleAmadeusError(error);
    }
  }

  /**
   * Book a car rental
   */
  async bookCar(offerData: any, driverInfo: any) {
    try {
      const client = this.amadeusService.getClient();

      const response = await client.ordering.transferOrders.post(
        JSON.stringify({
          data: {
            type: 'transfer-order',
            ...offerData,
            passengers: [{
              ...driverInfo,
            }],
          },
        })
      );

      return {
        data: this.amadeusService.extractData(response),
        confirmationNumber: response.data?.id,
      };
    } catch (error) {
      this.logger.error('Car booking failed', error);
      this.amadeusService.handleAmadeusError(error);
    }
  }
}
