/**
 * Genel API response tipi
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * Paginated API response tipi
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Export all types
export * from './auth';
export * from './common';
export * from './company-profile';
export * from './influencer-profile';
export * from './job';
export * from './job-application';
export * from './delivery';
export * from './user';
