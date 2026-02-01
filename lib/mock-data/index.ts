/**
 * Mock Data - API'ye bağlanmadan önce kullanılacak test verileri
 */

import type { 
  AuthResponse, 
  CompanyProfileResponse, 
  InfluencerProfileResponse,
  JobResponse,
  JobApplicationResponse,
  DeliveryResponse,
  UserResponse
} from '../api/types';

// Mock Users
export const mockCompanyUser: AuthResponse = {
  user: {
    userId: 'company-user-1',
    name: 'Tech Company Ltd.',
    email: 'company@example.com',
    role: 'user',
    accountType: 'company'
  },
  message: 'Login successful'
};

export const mockInfluencerUser: AuthResponse = {
  user: {
    userId: 'influencer-user-1',
    name: 'Jane Influencer',
    email: 'influencer@example.com',
    role: 'user',
    accountType: 'influencer'
  },
  message: 'Login successful'
};

// Mock Company Profile
export const mockCompanyProfile: CompanyProfileResponse = {
  _id: 'company-profile-1',
  user: 'company-user-1',
  companyName: 'Tech Company Ltd.',
  contactName: 'John Smith',
  phone: '+1 234 567 8900',
  address: '123 Tech Street, Silicon Valley, CA',
  createdAt: '2024-01-15T10:00:00Z'
};

// Mock Influencer Profile
export const mockInfluencerProfile: InfluencerProfileResponse = {
  _id: 'influencer-profile-1',
  user: 'influencer-user-1',
  fullName: 'Jane Influencer',
  city: 'Los Angeles',
  district: 'Hollywood',
  instagram: {
    username: 'jane_tech',
    profileUrl: 'https://instagram.com/jane_tech',
    followers: 125000
  },
  tiktok: {
    username: 'jane.tech',
    profileUrl: 'https://tiktok.com/@jane.tech',
    followers: 200000
  },
  categories: ['Technology', 'Lifestyle', 'Fashion'],
  samples: ['https://instagram.com/p/sample1', 'https://tiktok.com/@jane.tech/video/1'],
  shippingAddress: {
    name: 'Jane Influencer',
    phone: '+1 555 123 4567',
    city: 'Los Angeles',
    district: 'Hollywood',
    address: '456 Hollywood Blvd, Los Angeles, CA 90028'
  },
  status: 'ACTIVE',
  createdAt: '2024-01-10T10:00:00Z'
};

// Mock Jobs
export const mockJobs: JobResponse[] = [
  {
    _id: 'job-1',
    company: 'company-user-1',
    title: 'Teknoloji Ürün İnceleme Kampanyası',
    description: 'En son akıllı telefonumuzu inceleyecek ve ilgi çekici içerik oluşturacak bir influencer arıyoruz',
    type: 'POOL',
    products: [
      { name: 'Akıllı Telefon XYZ', quantity: 1 },
      { name: 'Telefon Kılıfı', quantity: 2 }
    ],
    contentRequest: {
      reels: 3,
      stories: 5,
      post: 2
    },
    deliveryDate: '2026-03-15T00:00:00Z',
    status: 'OPEN',
    createdAt: '2026-01-20T10:00:00Z'
  },
  {
    _id: 'job-2',
    company: 'company-user-1',
    title: 'Moda Markası İşbirliği',
    description: 'Yeni yaz koleksiyonumuzu sergileyecek bir moda influencer\'ı arıyoruz',
    type: 'POOL',
    products: [
      { name: 'Yaz Elbisesi', quantity: 3 },
      { name: 'Ayakkabı', quantity: 2 }
    ],
    contentRequest: {
      post: 4,
      stories: 10
    },
    deliveryDate: '2026-04-01T00:00:00Z',
    status: 'OPEN',
    createdAt: '2026-01-25T10:00:00Z'
  },
  {
    _id: 'job-3',
    company: 'company-user-1',
    title: 'YouTube Video Sponsorluğu',
    description: 'Yeni yazılımımız hakkında sponsorlu video çekecek bir teknoloji YouTuber\'ı arıyoruz',
    type: 'DIRECT',
    products: [
      { name: 'Yazılım Lisansı', quantity: 1 }
    ],
    contentRequest: {
      reels: 1,
      post: 1
    },
    deliveryDate: '2026-03-30T00:00:00Z',
    influencer: 'influencer-user-1',
    status: 'OPEN',
    createdAt: '2026-01-28T10:00:00Z'
  }
];

// Mock Job Applications
export const mockJobApplications: JobApplicationResponse[] = [
  {
    _id: 'application-1',
    job: 'job-1',
    influencer: 'influencer-user-1',
    status: 'APPLIED',
    createdAt: '2026-01-21T10:00:00Z'
  },
  {
    _id: 'application-2',
    job: 'job-3',
    influencer: 'influencer-user-1',
    status: 'ACCEPTED',
    createdAt: '2026-01-29T10:00:00Z'
  }
];

// Mock Deliveries
export const mockDeliveries: DeliveryResponse[] = [
  {
    _id: 'delivery-1',
    application: 'application-2',
    links: [
      'https://youtube.com/watch?v=example1',
      'https://instagram.com/p/example1'
    ],
    files: [],
    note: 'Video uploaded as requested. Let me know if you need any revisions.',
    createdAt: '2026-01-30T10:00:00Z'
  }
];

// Helper functions to get mock data
export const getMockData = {
  // Auth
  login: (email: string) => {
    if (email.includes('company')) return mockCompanyUser;
    return mockInfluencerUser;
  },

  // Company
  getCompanyProfile: () => mockCompanyProfile,
  getCompanyJobs: () => mockJobs.filter(job => job.company === 'company-user-1'),
  getJobApplicationsForJob: (jobId: string) => 
    mockJobApplications.filter(app => app.job === jobId),

  // Influencer
  getInfluencerProfile: () => mockInfluencerProfile,
  getAvailableJobs: () => mockJobs.filter(job => 
    job.status === 'OPEN' && (job.type === 'POOL' || job.influencer === 'influencer-user-1')
  ),
  getMyApplications: () => mockJobApplications.filter(app => 
    app.influencer === 'influencer-user-1'
  ),

  // Job
  getJobById: (jobId: string) => mockJobs.find(job => job._id === jobId),

  // Delivery
  getDeliveryByApplication: (applicationId: string) => 
    mockDeliveries.find(delivery => delivery.application === applicationId)
};
