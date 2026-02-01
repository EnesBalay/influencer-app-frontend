'use client';

import { useEffect, useState } from 'react';
import { jobService } from '@/lib/api/services';
import type { JobResponse } from '@/lib/api/types';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

export default function CompanyJobs() {
  const t = useTranslations('company');
  const tCommon = useTranslations('common');
  const tJob = useTranslations('job');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  
  const [jobs, setJobs] = useState<JobResponse[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'OPEN' | 'CLOSED'>('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const jobsData = await jobService.getCompanyJobs();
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

  const filteredJobs = jobs.filter(job => {
    if (filter === 'ALL') return true;
    return job.status === filter;
  });

  const handleDeleteJob = async (jobId: string) => {
    if (confirm(tCommon('confirmDelete'))) {
      try {
        await jobService.deleteJob(jobId);
        setJobs(jobs.filter(job => job._id !== jobId));
      } catch (err: any) {
        console.error('Error deleting job:', err);
        alert(err.message || 'Failed to delete job');
      }
    }
  };

  const handleCloseJob = async (jobId: string) => {
    try {
      await jobService.closeJob(jobId);
      setJobs(jobs.map(job => 
        job._id === jobId ? { ...job, status: 'CLOSED' as const } : job
      ));
    } catch (err: any) {
      console.error('Error closing job:', err);
      alert(err.message || 'Failed to close job');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">{t('jobs')}</h2>
          <a
            href={`/${locale}/company/jobs/create`}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            {tJob('createJob')}
          </a>
        </div>

        {/* Filter Tabs */}
        <div className="px-6 py-3 border-b border-gray-200">
          <div className="flex space-x-4">
            {['ALL', 'OPEN', 'CLOSED'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status as any)}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  filter === status
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tJob(`status${status}` as any)}
              </button>
            ))}
          </div>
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
            {/* Jobs List */}
            <div className="divide-y divide-gray-200">{filteredJobs.map((job) => (
            <div key={job._id} className="p-6 hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      job.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {tJob(`status${job.status}` as any)}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      job.type === 'POOL' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {tJob(`type${job.type}` as any)}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{job.description}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    {job.deliveryDate && (
                      <span>📅 {tJob('deliveryDate')}: {new Date(job.deliveryDate).toLocaleDateString()}</span>
                    )}
                    {job.contentRequest && (
                      <span>📹 
                        {job.contentRequest.reels ? `${job.contentRequest.reels} Reels ` : ''}
                        {job.contentRequest.stories ? `${job.contentRequest.stories} Stories ` : ''}
                        {job.contentRequest.post ? `${job.contentRequest.post} Post` : ''}
                      </span>
                    )}
                  </div>

                  {job.products && job.products.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {job.products.map((product, idx) => (
                        <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                          {product.name} (x{product.quantity})
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="ml-4 flex flex-col space-y-2">
                  <a
                    href={`/${locale}/company/jobs/${job._id}`}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-center"
                  >
                    {tJob('viewDetails')}
                  </a>
                  <a
                    href={`/${locale}/company/jobs/${job._id}/applications`}
                    className="px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition text-center"
                  >
                    {t('applications')}
                  </a>
                  {job.status === 'OPEN' && (
                    <button
                      onClick={() => handleCloseJob(job._id)}
                      className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
                    >
                      {tJob('closeJob')}
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteJob(job._id)}
                    className="px-4 py-2 text-sm border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition"
                  >
                    {tCommon('delete')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="px-6 py-12 text-center text-gray-500">
            {filter === 'ALL' ? tJob('noJobs') : tJob('noJobsFiltered')}
          </div>
        )}
      </>
      )}
      </div>
    </div>
  );
}
