/**
 * API Configuration
 * 
 * Merkezi API ayarları ve meta bilgiler
 * Backend endpoint'ler versiyonlanabilir ve kolayca değiştirebilir
 */

export const API_CONFIG = {
  // API versiyonu
  VERSION: 'v1',

  // Timeout (ms)
  TIMEOUT: Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000,

  // Base URL
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api',

  // Endpoints
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
      LOGOUT: '/auth/logout',
      REFRESH: '/auth/refresh',
      ME: '/auth/me',
    },
    // Yeni endpoint'ler buraya ekleyin
    // PRODUCTS: {
    //   LIST: '/products',
    //   DETAIL: (id: string) => `/products/${id}`,
    //   CREATE: '/products',
    //   UPDATE: (id: string) => `/products/${id}`,
    //   DELETE: (id: string) => `/products/${id}`,
    // },
  },

  // Retry stratejisi
  RETRY: {
    MAX_ATTEMPTS: 1,
    DELAY: 1000, // ms
  },

  // Cache stratejisi
  CACHE: {
    STALE_TIME: 60 * 1000, // 1 dakika
    GC_TIME: 5 * 60 * 1000, // 5 dakika
  },

  // HTTP status kodları
  STATUS_CODES: {
    SUCCESS: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    SERVER_ERROR: 500,
    SERVICE_UNAVAILABLE: 503,
  },
};

// Endpoint helper'ları
export const getAuthEndpoint = (action: keyof typeof API_CONFIG.ENDPOINTS.AUTH) => {
  return API_CONFIG.ENDPOINTS.AUTH[action];
};
