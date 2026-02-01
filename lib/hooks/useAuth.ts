'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService, LoginRequest, RegisterRequest } from '@/lib/api/services/auth';

// Query key'leri merkezi bir yerde tanımla (DRY ilkesi)
export const authKeys = {
  all: ['auth'] as const,
  login: () => [...authKeys.all, 'login'] as const,
  register: () => [...authKeys.all, 'register'] as const,
  logout: () => [...authKeys.all, 'logout'] as const,
  currentUser: () => ['user'] as const,
};

/**
 * Mevcut kullanıcı bilgisini getir
 */
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authKeys.currentUser(),
    queryFn: async () => {
      try {
        const response = await authService.getCurrentUser();
        return response.user;
      } catch (error) {
        // Cookie yoksa veya geçersizse null döndür
        return null;
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 dakika
  });
};

/**
 * Kullanıcı girişi mutation hook'u
 */
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      return authService.login(credentials);
    },
    onSuccess: (data) => {
      // Backend'den gelen response: { user: TokenUser, message: string }
      // Cache'e sadece user objesini kaydet
      queryClient.setQueryData(['user'], data.user);
      // Yönlendirme AuthForms'da yapılacak
    },
    onError: (error: unknown) => {
      // Hata AuthForms'da yakalanacak
      throw error;
    },
  });
};

/**
 * Kullanıcı kaydı mutation hook'u
 */
export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      return authService.register(data);
    },
    onSuccess: (data) => {
      // Backend'den gelen response: { user: TokenUser, message: string }
      // Cache'e sadece user objesini kaydet
      queryClient.setQueryData(['user'], data.user);
      // Yönlendirme RegisterForm'da yapılacak
    },
    onError: (error: unknown) => {
      // Hata RegisterForm'da yakalanacak
      throw error;
    },
  });
};

/**
 * Kullanıcı çıkışı mutation hook'u
 */
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return authService.logout();
    },
    onSuccess: () => {
      // Cache'i temizle
      queryClient.setQueryData(['user'], null);
      queryClient.invalidateQueries({ queryKey: ['user'] });
      // Toast ve yönlendirme component'ta yapılacak
    },
    onError: (error: unknown) => {
      // Hata component'ta yakalanacak
      throw error;
    },
  });
};
