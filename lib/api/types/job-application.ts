import { ApplicationStatus } from './common';

/**
 * Job Application types
 */
export interface JobApplication {
  _id: string;
  job: string;
  influencer: string;
  status: ApplicationStatus;
  rejectReason?: string;
  revisionNote?: string;
  createdAt: string;
}

export interface CreateJobApplicationRequest {
  job: string;
}

export interface UpdateJobApplicationStatusRequest {
  status: ApplicationStatus;
  rejectReason?: string;
  revisionNote?: string;
}

export interface JobApplicationResponse {
  _id: string;
  job: string;
  influencer: string;
  status: ApplicationStatus;
  rejectReason?: string;
  revisionNote?: string;
  createdAt: string;
}

export type JobApplicationListResponse = JobApplication[];
