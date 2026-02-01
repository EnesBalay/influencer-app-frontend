/**
 * Common types used across different services
 */

export type AccountType = 'company' | 'influencer';

export type UserRole = 'COMPANY' | 'INFLUENCER';

export type ProfileStatus = 'UNDER_REVIEW' | 'ACTIVE' | 'PASSIVE';

export type JobType = 'POOL' | 'DIRECT';

export type JobStatus = 'OPEN' | 'CLOSED';

export type ApplicationStatus = 
  | 'APPLIED' 
  | 'ACCEPTED' 
  | 'REJECTED' 
  | 'SHIPPED' 
  | 'DELIVERED' 
  | 'REVISION' 
  | 'APPROVED';

/**
 * Generic response type with message
 */
export interface MessageResponse {
  message: string;
}

/**
 * Generic list response
 */
export interface ListResponse<T> {
  data: T[];
  total?: number;
  page?: number;
  limit?: number;
}
