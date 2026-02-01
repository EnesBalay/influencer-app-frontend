'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getMockData } from '@/lib/mock-data';
import type { JobResponse, JobApplicationResponse } from '@/lib/api/types';

export default function JobApplications() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('application');
  const tCommon = useTranslations('common');
  const tCompany = useTranslations('company');
  
  const params = useParams();
  const jobId = params.id as string;
  const [job, setJob] = useState<JobResponse | null>(null);
  const [applications, setApplications] = useState<JobApplicationResponse[]>([]);

  useEffect(() => {
    const jobData = getMockData.getJobById(jobId);
    const applicationsData = getMockData.getJobApplicationsForJob(jobId);
    setJob(jobData || null);
    setApplications(applicationsData);
  }, [jobId]);

  const handleStatusUpdate = (applicationId: string, status: 'ACCEPTED' | 'REJECTED') => {
    setApplications(applications.map(app =>
      app._id === applicationId ? { ...app, status } : app
    ));
    console.log('Updating application status:', applicationId, status);
  };

  if (!job) {
    return <div className="text-center py-8">{t('notFound')}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{tCompany('applications')} for: {job.title}</h2>
              <p className="text-sm text-gray-500 mt-1">
                {applications.length} {applications.length === 1 ? 'application' : 'applications'}
              </p>
            </div>
            <a
              href={`/${locale}/company/jobs/${jobId}`}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
            >
              {tCompany('viewJob')}
            </a>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {applications.map((application) => (
            <div key={application._id} className="p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Influencer ID: {application.influencer}
                    </h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      application.status === 'APPLIED' ? 'bg-yellow-100 text-yellow-800' :
                      application.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' :
                      application.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                      application.status === 'DELIVERED' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {application.status}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-3">
                    {t('applied')}: {new Date(application.createdAt).toLocaleDateString()}
                  </p>

                  {application.rejectReason && (
                    <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
                      <p className="text-sm font-medium text-red-800">{t('rejectionReason')}:</p>
                      <p className="text-sm text-red-600">{application.rejectReason}</p>
                    </div>
                  )}
                </div>

                {application.status === 'APPLIED' && (
                  <div className="ml-4 flex flex-col space-y-2">
                    <button
                      onClick={() => handleStatusUpdate(application._id, 'ACCEPTED')}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
                    >
                      {t('acceptApplication')}
                    </button>
                    <button
                      onClick={() => {
                        const reason = prompt(t('rejectionReasonPrompt'));
                        handleStatusUpdate(application._id, 'REJECTED');
                        console.log('Rejection reason:', reason);
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                    >
                      {t('rejectApplication')}
                    </button>
                  </div>
                )}

                {application.status === 'DELIVERED' && (
                  <div className="ml-4">
                    <a
                      href={`/${locale}/company/deliveries/${application._id}`}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition inline-block"
                    >
                      {tCompany('reviewDelivery')}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {applications.length === 0 && (
          <div className="px-6 py-12 text-center text-gray-500">
            {tCompany('noApplicationsYet')}
          </div>
        )}
      </div>
    </div>
  );
}
