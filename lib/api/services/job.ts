import { httpPost, httpGet, httpPatch, httpDelete } from '../client';
import {
  JobResponse,
  CreateJobRequest,
  UpdateJobRequest,
  JobListResponse,
} from '../types/job';
import { MessageResponse } from '../types/common';

/**
 * Job servisi - İş ilanı endpoint'lerini yönetir
 */
export const jobService = {
  /**
   * Yeni iş ilanı oluştur (Şirket)
   * @param data - İş ilanı bilgileri
   * @returns Oluşturulan iş ilanı
   */
  createJob: async (data: CreateJobRequest): Promise<JobResponse> => {
    return httpPost<CreateJobRequest, JobResponse>('/jobs', data);
  },

  /**
   * Şirketin kendi iş ilanlarını getir
   * @returns İş ilanları listesi
   */
  getCompanyJobs: async (): Promise<JobListResponse> => {
    return httpGet<JobListResponse>('/jobs/company');
  },

  /**
   * Influencer için uygun işleri getir
   * - POOL tipi işler
   * - Kendisine gönderilen DIRECT işler
   * @returns İş ilanları listesi
   */
  getAvailableJobs: async (): Promise<JobListResponse> => {
    return httpGet<JobListResponse>('/jobs/available');
  },

  /**
   * İş ilanını ID ile getir
   * @param jobId - İş ilanı ID'si
   * @returns İş ilanı detayı
   */
  getJobById: async (jobId: string): Promise<JobResponse> => {
    return httpGet<JobResponse>(`/jobs/${jobId}`);
  },

  /**
   * İş ilanını kapat (Şirket)
   * @param jobId - İş ilanı ID'si
   * @returns Güncellenmiş iş ilanı
   */
  closeJob: async (jobId: string): Promise<JobResponse> => {
    return httpPatch<{ status: 'CLOSED' }, JobResponse>(`/jobs/${jobId}/close`, {
      status: 'CLOSED',
    });
  },

  /**
   * İş ilanını sil (Şirket)
   * @param jobId - İş ilanı ID'si
   */
  deleteJob: async (jobId: string): Promise<void> => {
    return httpDelete<void>(`/jobs/${jobId}`);
  },
};

export type { JobResponse, CreateJobRequest, UpdateJobRequest, JobListResponse };
