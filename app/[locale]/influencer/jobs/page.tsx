'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { jobService, jobApplicationService } from '@/lib/api/services';
import type { JobResponse } from '@/lib/api/types';

export default function AvailableJobs() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('influencer');
  const tJob = useTranslations('job');
  const tCommon = useTranslations('common');
  
  const [jobs, setJobs] = useState<JobResponse[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const jobsData = await jobService.getAvailableJobs();
        setJobs(jobsData);
      } catch (err: any) {
        console.error('Error fetching jobs:', err);
        setError(err.message || 'Failed to load jobs');
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobs();
  }, []);

  const handleApply = async (jobId: string) => {
    if (confirm(t('applyConfirm'))) {
      try {
        await jobApplicationService.applyToJob(jobId);
        setAppliedJobs(prev => new Set([...prev, jobId]));
        alert(t('applicationSubmitted'));
      } catch (err: any) {
        console.error('Error applying to job:', err);
        alert(err.message || 'Failed to apply to job');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">{t('availableJobs')}</h2>
          <p className="text-sm text-gray-500 mt-1">{jobs.length} {t('jobsAvailable')}</p>
        </div>

        {loading ? (
          <div className="px-6 py-12 text-center text-gray-500">
            {tCommon('loading')}...
          </div>
        ) : error ? (
          <div className="px-6 py-12 text-center text-red-500">
            {error}
          </div>
        ) : (
          <>
            <div className="divide-y divide-gray-200">
              {jobs.map((job) => {
            const hasApplied = appliedJobs.has(job._id);
            
            return (
              <div key={job._id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        job.type === 'POOL' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {tJob(`type${job.type}` as any)}
                      </span>
                      {hasApplied && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {t('youApplied')}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-gray-600 mb-3">{job.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                      {job.deliveryDate && (
                        <span className="flex items-center">
                          📅 <span className="ml-1">{tJob('deliveryDate')}: {new Date(job.deliveryDate).toLocaleDateString()}</span>
                        </span>
                      )}
                      {job.contentRequest && (
                        <span className="flex items-center">
                          📹 <span className="ml-1">
                            {job.contentRequest.reels ? `${job.contentRequest.reels} Reels ` : ''}
                            {job.contentRequest.stories ? `${job.contentRequest.stories} Stories ` : ''}
                            {job.contentRequest.post ? `${job.contentRequest.post} Post` : ''}
                          </span>
                        </span>
                      )}
                    </div>

                    {/* Products */}
                    {job.products && job.products.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm font-medium text-gray-700 mb-1">{tJob('products')}:</p>
                        <div className="flex flex-wrap gap-2">
                          {job.products.map((product, idx) => (
                            <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                              {product.name} (x{product.quantity})
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="ml-4 flex flex-col space-y-2">
                    <a
                      href={`/${locale}/influencer/jobs/${job._id}`}
                      className="px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition text-center"
                    >
                      {tJob('viewDetails')}
                    </a>
                    {!hasApplied ? (
                      <button
                        onClick={() => handleApply(job._id)}
                        className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                      >
                        {t('applyNow')}
                      </button>
                    ) : (
                      <button
                        disabled
                        className="px-4 py-2 text-sm bg-gray-300 text-gray-500 rounded-md cursor-not-allowed"
                      >
                        {t('alreadyApplied')}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          </div>

          {jobs.length === 0 && (
            <div className="px-6 py-12 text-center text-gray-500">
              {t('noJobsAvailable')}
            </div>
          )}
        </>
        )}
      </div>
    </div>
  );
}
