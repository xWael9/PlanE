import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors: any[] = [];

    // Handle HTTP exceptions
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object') {
        message = (exceptionResponse as any).message || message;
        errors = (exceptionResponse as any).errors || [];
      }
    }
    // Handle validation errors
    else if ((exception as any).name === 'ValidationError') {
      status = HttpStatus.UNPROCESSABLE_ENTITY;
      message = 'Validation failed';
      errors = (exception as any).errors || [];
    }
    // Handle Amadeus API errors
    else if ((exception as any).code && (exception as any).description) {
      status = (exception as any).statusCode || HttpStatus.BAD_GATEWAY;
      message = (exception as any).message || 'External service error';
      errors = (exception as any).errors || [];
    }
    // Handle other errors
    else if (exception instanceof Error) {
      message = exception.message;
      
      // Log stack trace for internal errors
      if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
        this.logger.error(
          `Internal server error: ${exception.message}`,
          exception.stack,
        );
      }
    }

    // Log error
    this.logger.error(
      `${request.method} ${request.url} - ${status} - ${message}`,
      {
        status,
        message,
        errors,
        path: request.url,
        method: request.method,
        ip: request.ip,
        userAgent: request.get('user-agent'),
      },
    );

    // Send response
    response.status(status).json({
      statusCode: status,
      message,
      error: HttpStatus[status],
      errors,
      timestamp: new Date().toISOString(),
      path: request.url,
      ...(process.env.NODE_ENV === 'development' && exception instanceof Error && {
        stack: exception.stack,
      }),
    });
  }
}
