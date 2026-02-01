import axios, { AxiosError } from 'axios';

/**
 * API hata response tipi
 */
export interface ErrorResponse {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

/**
 * Merkezi API hata sınıfı
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errors?: Record<string, string[]>;
  public readonly originalError: AxiosError | null;

  constructor(
    message: string,
    statusCode: number = 500,
    errors?: Record<string, string[]>,
    originalError: AxiosError | null = null
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errors = errors;
    this.originalError = originalError;

    // Prototype chain için gerekli (ES5 compatibility)
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  /**
   * Axios error'dan ApiError oluştur
   */
  static fromAxiosError(error: AxiosError<ErrorResponse>): ApiError {
    const status = error.response?.status || 500;
    const message =
      error.response?.data?.message || error.message || 'Bir hata oluştu';
    const errors = error.response?.data?.errors;

    return new ApiError(message, status, errors, error);
  }

  /**
   * Generic error'dan ApiError oluştur
   */
  static fromUnknownError(error: unknown): ApiError {
    if (error instanceof ApiError) {
      return error;
    }

    if (axios.isAxiosError(error)) {
      return ApiError.fromAxiosError(error);
    }

    const message = error instanceof Error ? error.message : 'Bilinmeyen hata oluştu';
    return new ApiError(message, 500);
  }

  /**
   * Hata mesajını formatla
   */
  getFormattedMessage(): string {
    if (this.errors && Object.keys(this.errors).length > 0) {
      const errorMessages = Object.values(this.errors)
        .flat()
        .join(', ');
      return errorMessages;
    }
    return this.message;
  }
}
