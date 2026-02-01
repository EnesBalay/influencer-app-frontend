'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { getMockData } from '@/lib/mock-data';
import type { JobResponse } from '@/lib/api/types';
import { useTranslations } from 'next-intl';

export default function JobDetail() {
  const params = useParams();
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('job');
  const tCommon = useTranslations('common');
  const jobId = params.id as string;
  const [job, setJob] = useState<JobResponse | null>(null);

  useEffect(() => {
    const jobData = getMockData.getJobById(jobId);
    setJob(jobData || null);
  }, [jobId]);

  if (!job) {
    return <div className="text-center py-8">{t('jobNotFound')}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                job.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {t(`status${job.status}` as any)}
              </span>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                job.type === 'POOL' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
              }`}>
                {t(`type${job.type}` as any)}
              </span>
            </div>
          </div>
          <a
            href={`/${locale}/company/jobs`}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
          >
            {tCommon('back')}
          </a>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('description')}</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{job.description}</p>
          </div>

          {/* Job Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
            {job.deliveryDate && (
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">{t('deliveryDate')}</label>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(job.deliveryDate).toLocaleDateString()}
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">{t('type')}</label>
              <p className="text-lg font-semibold text-gray-900">{t(`type${job.type}` as any)}</p>
            </div>

            {job.influencer && (
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">{t('assignedInfluencer')}</label>
                <p className="text-lg font-semibold text-gray-900">{job.influencer}</p>
              </div>
            )}
          </div>

          {/* Content Request */}
          {job.contentRequest && (
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('contentRequest')}</h3>
              <div className="space-y-2">
                {job.contentRequest.reels && (
                  <p className="text-gray-700">📹 {job.contentRequest.reels} Reels</p>
                )}
                {job.contentRequest.stories && (
                  <p className="text-gray-700">📱 {job.contentRequest.stories} Stories</p>
                )}
                {job.contentRequest.post && (
                  <p className="text-gray-700">📸 {job.contentRequest.post} Posts</p>
                )}
              </div>
            </div>
          )}

          {/* Products */}
          {job.products && job.products.length > 0 && (
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('products')}</h3>
              <div className="space-y-2">
                {job.products.map((product, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-700">
                      {product.name} × {product.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-gray-200 flex gap-3">
            <a
              href={`/${locale}/company/jobs/${job._id}/applications`}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              {t('viewApplications')}
            </a>
            {job.status === 'OPEN' && (
              <button
                onClick={() => {
                  if (confirm(t('confirmCloseJob'))) {
                    console.log('Closing job:', job._id);
                    window.location.href = `/${locale}/company/jobs`;
                  }
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
              >
                {t('closeJob')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
