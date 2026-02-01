'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getMockData } from '@/lib/mock-data';
import type { JobApplicationResponse, JobResponse } from '@/lib/api/types';

export default function MyApplications() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('application');
  const tInfluencer = useTranslations('influencer');
  const tCommon = useTranslations('common');
  
  const [applications, setApplications] = useState<JobApplicationResponse[]>([]);
  const [jobs, setJobs] = useState<Map<string, JobResponse>>(new Map());

  useEffect(() => {
    const applicationsData = getMockData.getMyApplications();
    const jobsMap = new Map<string, JobResponse>();
    
    applicationsData.forEach(app => {
      const job = getMockData.getJobById(app.job);
      if (job) {
        jobsMap.set(job._id, job);
      }
    });
    
    setApplications(applicationsData);
    setJobs(jobsMap);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'ACCEPTED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      case 'DELIVERED':
        return 'bg-blue-100 text-blue-800';
      case 'APPROVED':
        return 'bg-purple-100 text-purple-800';
      case 'REVISION':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">{tInfluencer('myApplications')}</h2>
          <p className="text-sm text-gray-500 mt-1">{applications.length} {tInfluencer('totalApplicationsCount')}</p>
        </div>

        <div className="divide-y divide-gray-200">
          {applications.map((application) => {
            const job = jobs.get(application.job);
            
            return (
              <div key={application._id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {job?.title || `Job ID: ${application.job}`}
                      </h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                        {application.status}
                      </span>
                    </div>
                    
                    {job && (
                      <p className="text-gray-600 mb-3">{job.description}</p>
                    )}
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>📅 {t('applied')}: {new Date(application.createdAt).toLocaleDateString()}</span>
                      {job && (
                        <>
                          <span>� {t('type')}: {job.type}</span>
                          {job.deliveryDate && <span>⏰ {new Date(job.deliveryDate).toLocaleDateString()}</span>}
                        </>
                      )}
                    </div>

                    {/* Status Messages */}
                    {application.status === 'REJECTED' && application.rejectReason && (
                      <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm font-medium text-red-800">{t('rejectionReason')}:</p>
                        <p className="text-sm text-red-600">{application.rejectReason}</p>
                      </div>
                    )}

                    {application.status === 'REVISION' && application.revisionNote && (
                      <div className="mt-3 p-3 bg-orange-50 border border-orange-200 rounded-md">
                        <p className="text-sm font-medium text-orange-800">{t('revisionRequested')}:</p>
                        <p className="text-sm text-orange-600">{application.revisionNote}</p>
                      </div>
                    )}

                    {application.status === 'APPROVED' && (
                      <div className="mt-3 p-3 bg-purple-50 border border-purple-200 rounded-md">
                        <p className="text-sm font-medium text-purple-800">
                          {t('deliveryApproved')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="ml-4 flex flex-col space-y-2">
                    {job && (
                      <a
                        href={`/${locale}/influencer/jobs/${job._id}`}
                        className="px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition text-center"
                      >
                        {tCommon('view')} Job
                      </a>
                    )}
                    
                    {application.status === 'ACCEPTED' && (
                      <a
                        href={`/${locale}/influencer/applications/${application._id}/deliver`}
                        className="px-4 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition text-center"
                      >
                        {tInfluencer('uploadDelivery')}
                      </a>
                    )}

                    {(application.status === 'REVISION' || application.status === 'DELIVERED') && (
                      <a
                        href={`/${locale}/influencer/applications/${application._id}/deliver`}
                        className="px-4 py-2 text-sm bg-orange-600 text-white rounded-md hover:bg-orange-700 transition text-center"
                      >
                        {tInfluencer('updateDelivery')}
                      </a>
                    )}

                    {application.status === 'APPLIED' && (
                      <div className="px-4 py-2 text-sm bg-yellow-50 border border-yellow-300 text-yellow-800 rounded-md text-center">
                        {tInfluencer('waitingReview')}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {applications.length === 0 && (
          <div className="px-6 py-12 text-center text-gray-500">
            <p className="mb-4">{tInfluencer('noApplicationsYet')}</p>
            <a
              href={`/${locale}/influencer/jobs`}
              className="inline-block px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              {tInfluencer('browseJobs')}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
