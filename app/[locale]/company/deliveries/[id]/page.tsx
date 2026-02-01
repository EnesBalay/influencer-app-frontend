'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getMockData, mockDeliveries } from '@/lib/mock-data';
import type { DeliveryResponse, JobApplicationResponse } from '@/lib/api/types';

export default function ReviewDelivery() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('delivery');
  const tCommon = useTranslations('common');
  
  const params = useParams();
  const applicationId = params.id as string;
  
  const [application, setApplication] = useState<JobApplicationResponse | null>(null);
  const [delivery, setDelivery] = useState<DeliveryResponse | null>(null);
  const [revisionNote, setRevisionNote] = useState('');

  useEffect(() => {
    const applicationsData = getMockData.getJobApplicationsForJob('job-1');
    const app = applicationsData.find(a => a._id === applicationId);
    setApplication(app || null);
    
    const deliveryData = getMockData.getDeliveryByApplication(applicationId);
    setDelivery(deliveryData || null);
  }, [applicationId]);

  const handleReview = (status: 'APPROVED' | 'REVISION') => {
    if (status === 'REVISION' && !revisionNote.trim()) {
      alert(t('provideRevisionNote'));
      return;
    }
    
    console.log('Reviewing delivery:', {
      deliveryId: delivery?._id,
      status,
      revisionNote: status === 'REVISION' ? revisionNote : undefined
    });
    
    alert(`${status === 'APPROVED' ? t('deliveryApproved') : t('deliveryRevisionRequested')}`);
    window.location.href = `/${locale}/company/jobs`;
  };

  if (!application || !delivery) {
    return <div className="text-center py-8">{t('notFound')}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{t('reviewDelivery')}</h2>
            <p className="text-sm text-gray-500 mt-1">
              Influencer: {application.influencer}
            </p>
          </div>
          <a
            href={`/${locale}/company/jobs`}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
          >
            {tCommon('back')}
          </a>
        </div>

        <div className="p-6 space-y-6">
          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <p className="text-sm text-blue-800">
              {t('reviewInfoMessage')}
            </p>
          </div>

          {/* Delivery Content */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('submittedContent')}</h3>
            
            {/* Links */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('contentLinks')}</label>
              <div className="space-y-2">
                {delivery?.links?.map((link, index) => (
                  <a
                    key={index}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center">
                      <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      <span className="text-blue-600 hover:underline truncate">{link}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Note */}
            {delivery.note && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('note')}</label>
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-md">
                  <p className="text-gray-900">{delivery.note}</p>
                </div>
              </div>
            )}

            {/* Submission Date */}
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-500">{t('submitted')}</label>
              <p className="text-gray-900">{new Date(delivery.createdAt).toLocaleString()}</p>
            </div>
          </div>

          {/* Review Section */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('yourReview')}</h3>
            
            {/* Revision Note */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('revisionNotesLabel')}
              </label>
              <textarea
                rows={4}
                value={revisionNote}
                onChange={(e) => setRevisionNote(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={t('revisionNotesPlaceholder')}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => handleReview('APPROVED')}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition font-semibold"
              >
                {t('approveDelivery')}
              </button>
              <button
                onClick={() => handleReview('REVISION')}
                className="flex-1 px-6 py-3 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition font-semibold"
              >
                {t('requestRevision')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
