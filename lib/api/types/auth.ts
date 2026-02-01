/**
 * Login request tipi
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Register request tipi - Backend'e göre güncellenmiş
 */
export interface RegisterRequest {
  name: string; // Backend name bekliyor
  email: string;
  password: string;
}

/**
 * Token User tipi - Backend'in döndüğü format
 */
export interface TokenUser {
  name: string;
  userId: string;
  role: 'admin' | 'user' | 'worker' | 'owner';
  email?: string;
  accountType?: 'company' | 'influencer';
}

/**
 * Auth response tipi (Login ve Register için kullanılan)
 * Backend: { user: TokenUser, message: string }
 */
export interface AuthResponse {
  user: TokenUser;
  message: string;
}

/**
 * User bilgisi tipi
 */
export interface User {
  name: string;
  userId: string;
  role: 'admin' | 'user' | 'worker' | 'owner';
}
