/**
 * User types
 */
export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  accountType?: 'company' | 'influencer';
  onboardingCompleted?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateUserRequest {
  name: string;
  email: string;
}

export interface UpdatePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface ChangeRoleRequest {
  role: string;
}

export interface UserResponse {
  user: User;
  message: string;
}

export interface UsersResponse {
  users: User[];
  message: string;
}

export interface MessageOnlyResponse {
  msg?: string;
  message?: string;
}
