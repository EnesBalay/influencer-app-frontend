import { JobType, JobStatus } from './common';

/**
 * Job types
 */
export interface Job {
  _id: string;
  company: string;
  influencer?: string;
  type: JobType;
  title: string;
  description: string;
  products?: Array<{
    name: string;
    quantity: number;
  }>;
  contentRequest?: {
    reels?: number;
    stories?: number;
    post?: number;
  };
  deliveryDate?: string;
  status: JobStatus;
  createdAt: string;
}

export interface CreateJobRequest {
  influencer?: string;
  type: JobType;
  title: string;
  description: string;
  products?: Array<{
    name: string;
    quantity: number;
  }>;
  contentRequest?: {
    reels?: number;
    stories?: number;
    post?: number;
  };
  deliveryDate?: string;
}

export interface UpdateJobRequest extends Partial<CreateJobRequest> {
  status?: JobStatus;
}

export interface JobResponse {
  _id: string;
  company: string;
  influencer?: string;
  type: JobType;
  title: string;
  description: string;
  products?: Array<{
    name: string;
    quantity: number;
  }>;
  contentRequest?: {
    reels?: number;
    stories?: number;
    post?: number;
  };
  deliveryDate?: string;
  status: JobStatus;
  createdAt: string;
}

export type JobListResponse = Job[];
