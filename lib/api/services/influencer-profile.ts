import { httpPost, httpGet } from '../client';
import {
  InfluencerProfileResponse,
  CreateInfluencerProfileRequest,
  UpdateInfluencerProfileRequest,
} from '../types/influencer-profile';

/**
 * Influencer Profile servisi - Influencer profil endpoint'lerini yönetir
 */
export const influencerProfileService = {
  /**
   * Influencer profili oluştur veya güncelle
   * @param data - Profil bilgileri
   * @returns Oluşturulan veya güncellenen profil
   */
  createOrUpdate: async (
    data: CreateInfluencerProfileRequest | UpdateInfluencerProfileRequest
  ): Promise<InfluencerProfileResponse> => {
    return httpPost<
      CreateInfluencerProfileRequest | UpdateInfluencerProfileRequest,
      InfluencerProfileResponse
    >('/influencer-profiles', data);
  },

  /**
   * Kendi influencer profilimi getir
   * @returns Kullanıcının influencer profili
   */
  getMyProfile: async (): Promise<InfluencerProfileResponse> => {
    return httpGet<InfluencerProfileResponse>('/influencer-profiles');
  },
};

export type {
  InfluencerProfileResponse,
  CreateInfluencerProfileRequest,
  UpdateInfluencerProfileRequest,
};
