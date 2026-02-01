import { httpPost, httpGet } from '../client';
import {
  CompanyProfileResponse,
  CreateCompanyProfileRequest,
  UpdateCompanyProfileRequest,
} from '../types/company-profile';

/**
 * Company Profile servisi - Şirket profil endpoint'lerini yönetir
 */
export const companyProfileService = {
  /**
   * Şirket profili oluştur veya güncelle
   * @param data - Profil bilgileri
   * @returns Oluşturulan veya güncellenen profil
   */
  createOrUpdate: async (
    data: CreateCompanyProfileRequest | UpdateCompanyProfileRequest
  ): Promise<CompanyProfileResponse> => {
    return httpPost<
      CreateCompanyProfileRequest | UpdateCompanyProfileRequest,
      CompanyProfileResponse
    >('/company-profiles', data);
  },

  /**
   * Kendi şirket profilimi getir
   * @returns Kullanıcının şirket profili
   */
  getMyProfile: async (): Promise<CompanyProfileResponse> => {
    return httpGet<CompanyProfileResponse>('/company-profiles');
  },
};

export type {
  CompanyProfileResponse,
  CreateCompanyProfileRequest,
  UpdateCompanyProfileRequest,
};
