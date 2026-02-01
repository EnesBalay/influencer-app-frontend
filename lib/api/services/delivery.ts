import { httpPost, httpPatch } from '../client';
import {
  DeliveryResponse,
  CreateDeliveryRequest,
  ReviewDeliveryRequest,
} from '../types/delivery';
import { MessageResponse } from '../types/common';

/**
 * Delivery servisi - Teslimat endpoint'lerini yönetir
 */
export const deliveryService = {
  /**
   * İş teslimi yükle (Influencer)
   * @param applicationId - Başvuru ID'si
   * @param data - Teslimat bilgileri (linkler, dosyalar, not)
   * @returns Oluşturulan teslimat
   */
  uploadDelivery: async (
    applicationId: string,
    data: CreateDeliveryRequest
  ): Promise<DeliveryResponse> => {
    return httpPost<CreateDeliveryRequest, DeliveryResponse>(
      `/applications/${applicationId}/delivery`,
      data
    );
  },

  /**
   * Teslimi değerlendir (Şirket)
   * @param deliveryId - Teslimat ID'si
   * @param data - Değerlendirme bilgisi (APPROVED veya REVISION)
   * @returns Başarı mesajı
   */
  reviewDelivery: async (
    deliveryId: string,
    data: ReviewDeliveryRequest
  ): Promise<MessageResponse> => {
    return httpPatch<ReviewDeliveryRequest, MessageResponse>(
      `/deliveries/${deliveryId}/review`,
      data
    );
  },
};

export type { DeliveryResponse, CreateDeliveryRequest, ReviewDeliveryRequest };
