import { httpPost, httpGet, httpPatch } from '../client';
import {
  JobApplicationResponse,
  UpdateJobApplicationStatusRequest,
  JobApplicationListResponse,
} from '../types/job-application';

/**
 * Job Application servisi - İş başvurusu endpoint'lerini yönetir
 */
export const jobApplicationService = {
  /**
   * İş ilanına başvur (Influencer)
   * @param jobId - İş ilanı ID'si
   * @returns Oluşturulan başvuru
   */
  applyToJob: async (jobId: string): Promise<JobApplicationResponse> => {
    return httpPost<{}, JobApplicationResponse>(`/job-applications/${jobId}/apply`, {});
  },

  /**
   * İş ilanının başvurularını getir (Şirket)
   * @param jobId - İş ilanı ID'si
   * @returns Başvurular listesi
   */
  getJobApplications: async (jobId: string): Promise<JobApplicationListResponse> => {
    return httpGet<JobApplicationListResponse>(`/job-applications/${jobId}/applications`);
  },

  /**
   * Başvuru durumunu güncelle - Kabul et / Reddet (Şirket)
   * @param applicationId - Başvuru ID'si
   * @param data - Durum bilgisi (ACCEPTED veya REJECTED)
   * @returns Güncellenmiş başvuru
   */
  updateApplicationStatus: async (
    applicationId: string,
    data: UpdateJobApplicationStatusRequest
  ): Promise<JobApplicationResponse> => {
    return httpPatch<UpdateJobApplicationStatusRequest, JobApplicationResponse>(
      `/job-applications/application/${applicationId}`,
      data
    );
  },
};

export type {
  JobApplicationResponse,
  UpdateJobApplicationStatusRequest,
  JobApplicationListResponse,
};
