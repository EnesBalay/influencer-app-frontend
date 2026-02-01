'use client';

import { useEffect, useState } from 'react';
import { influencerProfileService, jobService } from '@/lib/api/services';
import type { InfluencerProfileResponse, JobApplicationResponse } from '@/lib/api/types';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

export default function InfluencerDashboard() {
  const t = useTranslations('influencer');
  const tDash = useTranslations('dashboard');
  const tApp = useTranslations('application');
  const tCommon = useTranslations('common');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  
  const [profile, setProfile] = useState<InfluencerProfileResponse | null>(null);
  const [applications, setApplications] = useState<JobApplicationResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalApplications: 0,
    pendingApplications: 0,
    acceptedApplications: 0,
    availableJobs: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [profileData, availableJobs] = await Promise.all([
          influencerProfileService.getMyProfile(),
          jobService.getAvailableJobs()
        ]);
        
        setProfile(profileData);
        // Note: No API endpoint for influencer's own applications yet
        // Using empty array for now
        setApplications([]);
        
        setStats({
          totalApplications: 0, // TODO: Need API endpoint
          pendingApplications: 0, // TODO: Need API endpoint
          acceptedApplications: 0, // TODO: Need API endpoint
          availableJobs: availableJobs.length
        });
      } catch (err: any) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">{tCommon('loading')}...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {tDash('welcome')}, {profile?.user || t('influencer')}
        </h2>
        <p className="text-gray-600">
          {t('dashboardSubtitle')}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="shrink-0">
                <div className="rounded-md bg-blue-500 p-3">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{tApp('totalApplications')}</dt>
                  <dd className="text-3xl font-semibold text-gray-900">{stats.totalApplications}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="shrink-0">
                <div className="rounded-md bg-yellow-500 p-3">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{tApp('pending')}</dt>
                  <dd className="text-3xl font-semibold text-gray-900">{stats.pendingApplications}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="shrink-0">
                <div className="rounded-md bg-green-500 p-3">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{tApp('accepted')}</dt>
                  <dd className="text-3xl font-semibold text-gray-900">{stats.acceptedApplications}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="shrink-0">
                <div className="rounded-md bg-purple-500 p-3">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{tDash('availableJobs')}</dt>
                  <dd className="text-3xl font-semibold text-gray-900">{stats.availableJobs}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">{tApp('recentApplications')}</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {applications.slice(0, 5).map((application) => (
            <a
              key={application._id}
              href={`/${locale}/influencer/applications/${application._id}`}
              className="block px-6 py-4 hover:bg-gray-50 transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {tApp('jobId')}: {application.job}
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {tApp('applied')}: {new Date(application.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="ml-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    application.status === 'APPLIED' ? 'bg-yellow-100 text-yellow-800' :
                    application.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' :
                    application.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {tApp(`status${application.status}` as any)}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
        {applications.length === 0 && (
          <div className="px-6 py-8 text-center text-gray-500">
            {tApp('noApplications')}
          </div>
        )}
      </div>
    </div>
  );
}
