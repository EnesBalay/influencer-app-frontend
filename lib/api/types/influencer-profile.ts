import { ProfileStatus } from './common';

/**
 * Influencer Profile types
 */
export interface SocialMediaStats {
  username?: string;
  profileUrl?: string;
  followers?: number;
}

export interface ShippingAddress {
  name?: string;
  phone?: string;
  city?: string;
  district?: string;
  address?: string;
}

export interface InfluencerProfile {
  _id: string;
  user: string;
  fullName?: string;
  city?: string;
  district?: string;
  instagram?: SocialMediaStats;
  tiktok?: SocialMediaStats;
  categories?: string[];
  samples?: string[];
  shippingAddress?: ShippingAddress;
  status?: ProfileStatus;
  createdAt: string;
}

export interface CreateInfluencerProfileRequest {
  fullName?: string;
  city?: string;
  district?: string;
  instagram?: SocialMediaStats;
  tiktok?: SocialMediaStats;
  categories?: string[];
  samples?: string[];
  shippingAddress?: ShippingAddress;
}

export interface UpdateInfluencerProfileRequest extends Partial<CreateInfluencerProfileRequest> {}

export interface InfluencerProfileResponse {
  _id: string;
  user: string;
  fullName?: string;
  city?: string;
  district?: string;
  instagram?: SocialMediaStats;
  tiktok?: SocialMediaStats;
  categories?: string[];
  samples?: string[];
  shippingAddress?: ShippingAddress;
  status?: ProfileStatus;
  createdAt: string;
}
