import { httpPost, httpGet } from '../client';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types/auth';

/**
 * Auth servisi - Login ve Register endpoint'lerini yönetir
 */
export const authService = {
  /**
   * Kullanıcı girişi
   * @param credentials - Email ve şifre
   * @returns Giriş yapan kullanıcı bilgileri
   */
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    return httpPost<LoginRequest, AuthResponse>('/auth/login', credentials);
  },

  /**
   * Kullanıcı kaydı
   * @param data - Kayıt bilgileri
   * @returns Kaydı yapılan kullanıcı bilgileri
   */
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    return httpPost<RegisterRequest, AuthResponse>('/auth/register', data);
  },

  /**
   * Kullanıcı çıkışı
   * Backend'de logout işlemi yapılır ve cookie silinir
   */
  logout: async (): Promise<{ message: string }> => {
    return httpGet<{ message: string }>('/auth/logout');
  },

  /**
   * Mevcut kullanıcı bilgisini getir
   * Cookie'deki token ile authenticate olur
   */
  getCurrentUser: async (): Promise<AuthResponse> => {
    return httpGet<AuthResponse>('/users/showMe');
  },
};

export type { LoginRequest, RegisterRequest, AuthResponse };
