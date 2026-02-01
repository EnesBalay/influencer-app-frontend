'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getMockData } from '@/lib/mock-data';
import type { JobResponse } from '@/lib/api/types';

export default function JobDetail() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('job');
  const tInfluencer = useTranslations('influencer');
  const tCommon = useTranslations('common');
  
  const params = useParams();
  const jobId = params.id as string;
  const [job, setJob] = useState<JobResponse | null>(null);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const jobData = getMockData.getJobById(jobId);
    const applicationsData = getMockData.getMyApplications();
    
    setJob(jobData || null);
    setHasApplied(applicationsData.some(app => app.job === jobId));
  }, [jobId]);

  const handleApply = () => {
    if (confirm(tInfluencer('applyConfirm'))) {
      setHasApplied(true);
      console.log('Applying to job:', jobId);
      alert(tInfluencer('applicationSubmitted'));
    }
  };

  if (!job) {
    return <div className="text-center py-8">{t('jobNotFound')}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
            <a
              href={`/${locale}/influencer/jobs`}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
            >
              {tInfluencer('backToJobs')}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              job.type === 'POOL' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
            }`}>
              {t(`type${job.type}` as any)}
            </span>
            {hasApplied && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {tInfluencer('youApplied')}
              </span>
            )}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Delivery Date Banner */}
          {job.deliveryDate && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">{t('deliveryDate')}</p>
                  <p className="text-lg font-semibold text-blue-900">
                    {new Date(job.deliveryDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('description')}</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{job.description}</p>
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

          {/* Requirements - Removed as backend doesn't have this */}

          {/* Apply Button */}
          {!hasApplied ? (
            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={handleApply}
                className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-md hover:bg-blue-700 transition"
              >
                {tInfluencer('applyNow')}
              </button>
              <p className="text-sm text-gray-500 mt-2">
                {t('byApplying')}
              </p>
            </div>
          ) : (
            <div className="pt-4 border-t border-gray-200">
              <div className="bg-green-50 border border-green-200 rounded-md p-4">
                <p className="text-green-800 font-medium">{tInfluencer('alreadyAppliedMessage')}</p>
                <p className="text-sm text-green-600 mt-1">
                  {tInfluencer('checkApplicationsPage')}
                </p>
              </div>
              <a
                href={`/${locale}/influencer/applications`}
                className="inline-block mt-3 px-6 py-2 border border-green-600 text-green-600 rounded-md hover:bg-green-50 transition"
              >
                {tInfluencer('viewMyApplications')}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
