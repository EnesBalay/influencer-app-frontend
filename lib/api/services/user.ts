import { httpGet, httpPatch } from '../client';
import {
  User,
  UserResponse,
  UsersResponse,
  UpdateUserRequest,
  UpdatePasswordRequest,
  ChangeRoleRequest,
  MessageOnlyResponse,
} from '../types/user';

/**
 * User servisi - Kullanıcı endpoint'lerini yönetir
 */
export const userService = {
  /**
   * Tüm kullanıcıları getir (Admin)
   * @returns Kullanıcılar listesi
   */
  getAllUsers: async (): Promise<UsersResponse> => {
    return httpGet<UsersResponse>('/users');
  },

  /**
   * Kullanıcıyı ID ile getir
   * @param userId - Kullanıcı ID'si
   * @returns Kullanıcı bilgileri
   */
  getUserById: async (userId: string): Promise<UserResponse> => {
    return httpGet<UserResponse>(`/users/${userId}`);
  },

  /**
   * Mevcut kullanıcı bilgisini getir
   * @returns Mevcut kullanıcı bilgileri
   */
  getCurrentUser: async (): Promise<UserResponse> => {
    return httpGet<UserResponse>('/users/showMe');
  },

  /**
   * Kullanıcı bilgilerini güncelle
   * @param data - Güncellenecek bilgiler (name, email)
   * @returns Güncellenmiş kullanıcı bilgileri
   */
  updateUser: async (data: UpdateUserRequest): Promise<UserResponse> => {
    return httpPatch<UpdateUserRequest, UserResponse>('/users/updateUser', data);
  },

  /**
   * Kullanıcı şifresini güncelle
   * @param data - Eski ve yeni şifre
   * @returns Başarı mesajı
   */
  updatePassword: async (data: UpdatePasswordRequest): Promise<MessageOnlyResponse> => {
    return httpPatch<UpdatePasswordRequest, MessageOnlyResponse>(
      '/users/updateUserPassword',
      data
    );
  },

  /**
   * Kullanıcı rolünü değiştir (Admin)
   * @param userId - Kullanıcı ID'si
   * @param data - Yeni rol bilgisi
   * @returns Başarı mesajı
   */
  changeUserRole: async (
    userId: string,
    data: ChangeRoleRequest
  ): Promise<MessageOnlyResponse> => {
    return httpPatch<ChangeRoleRequest, MessageOnlyResponse>(
      `/users/${userId}/role`,
      data
    );
  },
};

export type {
  User,
  UserResponse,
  UsersResponse,
  UpdateUserRequest,
  UpdatePasswordRequest,
  ChangeRoleRequest,
};
