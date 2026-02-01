import { ProfileStatus } from './common';

/**
 * Company Profile types
 */
export interface CompanyProfile {
  _id: string;
  user: string;
  companyName: string;
  contactName?: string;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface CreateCompanyProfileRequest {
  companyName: string;
  contactName?: string;
  phone?: string;
  address?: string;
}

export interface UpdateCompanyProfileRequest extends Partial<CreateCompanyProfileRequest> {}

export interface CompanyProfileResponse {
  _id: string;
  user: string;
  companyName: string;
  contactName?: string;
  phone?: string;
  address?: string;
  createdAt: string;
}
