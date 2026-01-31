import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Amadeus = require('amadeus');

@Injectable()
export class AmadeusService implements OnModuleInit {
  private readonly logger = new Logger(AmadeusService.name);
  private client: any;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    this.initializeClient();
  }

  private initializeClient() {
    try {
      this.client = new Amadeus({
        clientId: this.configService.get<string>('AMADEUS_CLIENT_ID'),
        clientSecret: this.configService.get<string>('AMADEUS_CLIENT_SECRET'),
        hostname: this.configService.get<string>('AMADEUS_HOSTNAME') || 'test',
        logLevel: this.configService.get<string>('NODE_ENV') === 'development' ? 'debug' : 'silent',
      });

      this.logger.log('Amadeus client initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize Amadeus client', error);
      throw error;
    }
  }

  getClient(): any {
    if (!this.client) {
      this.initializeClient();
    }
    return this.client;
  }

  /**
   * Generic error handler for Amadeus API responses
   */
  handleAmadeusError(error: any): never {
    this.logger.error('Amadeus API Error', {
      code: error.code,
      description: error.description,
      response: error.response,
    });

    // Map Amadeus errors to our application errors
    const errorMap = {
      400: 'Invalid request parameters',
      401: 'Authentication failed',
      403: 'Access forbidden',
      404: 'Resource not found',
      429: 'Rate limit exceeded',
      500: 'Amadeus service error',
    };

    const statusCode = error.response?.statusCode || error.code || 500;
    const message = errorMap[statusCode] || 'An error occurred with the travel service';

    throw {
      statusCode,
      message,
      details: error.description || error.message,
      errors: error.response?.result?.errors || [],
    };
  }

  /**
   * Extract data from Amadeus response
   */
  extractData<T>(response: any): T {
    return response.data as T;
  }

  /**
   * Extract metadata from Amadeus response
   */
  extractMeta(response: any) {
    return response.meta || {};
  }

  /**
   * Extract dictionaries from Amadeus response
   */
  extractDictionaries(response: any) {
    return response.dictionaries || {};
  }
}
