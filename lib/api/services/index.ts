/**
 * Services Index - Tüm servisleri merkezi bir yerden export et
 * Bu, DRY ilkesine uygun import'ları kolaylaştırır
 */

// Auth Service
export { authService } from './auth';
export type { LoginRequest, RegisterRequest, AuthResponse } from './auth';

// Company Profile Service
export { companyProfileService } from './company-profile';
export type {
  CompanyProfileResponse,
  CreateCompanyProfileRequest,
  UpdateCompanyProfileRequest,
} from './company-profile';

// Influencer Profile Service
export { influencerProfileService } from './influencer-profile';
export type {
  InfluencerProfileResponse,
  CreateInfluencerProfileRequest,
  UpdateInfluencerProfileRequest,
} from './influencer-profile';

// Job Service
export { jobService } from './job';
export type {
  JobResponse,
  CreateJobRequest,
  UpdateJobRequest,
  JobListResponse,
} from './job';

// Job Application Service
export { jobApplicationService } from './job-application';
export type {
  JobApplicationResponse,
  UpdateJobApplicationStatusRequest,
  JobApplicationListResponse,
} from './job-application';

// Delivery Service
export { deliveryService } from './delivery';
export type {
  DeliveryResponse,
  CreateDeliveryRequest,
  ReviewDeliveryRequest,
} from './delivery';

// User Service
export { userService } from './user';
export type {
  User,
  UserResponse,
  UsersResponse,
  UpdateUserRequest,
  UpdatePasswordRequest,
  ChangeRoleRequest,
} from './user';
