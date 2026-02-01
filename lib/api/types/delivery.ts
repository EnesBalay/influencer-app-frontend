import { ApplicationStatus } from './common';

/**
 * Delivery types
 */
export interface Delivery {
  _id: string;
  application: string;
  links?: string[];
  files?: string[];
  note?: string;
  createdAt: string;
}

export interface CreateDeliveryRequest {
  links?: string[];
  files?: string[];
  note?: string;
}

export interface ReviewDeliveryRequest {
  status: ApplicationStatus;
  revisionNote?: string;
}

export interface DeliveryResponse {
  _id: string;
  application: string;
  links?: string[];
  files?: string[];
  note?: string;
  createdAt: string;
}
