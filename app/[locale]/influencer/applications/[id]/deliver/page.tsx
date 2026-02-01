'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getMockData } from '@/lib/mock-data';
import type { JobApplicationResponse } from '@/lib/api/types';

export default function UploadDelivery() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('delivery');
  const tCommon = useTranslations('common');
  
  const params = useParams();
  const router = useRouter();
  const applicationId = params.id as string;
  
  const [application, setApplication] = useState<JobApplicationResponse | null>(null);
  const [formData, setFormData] = useState({
    links: [''],
    note: ''
  });

  useEffect(() => {
    const applicationsData = getMockData.getMyApplications();
    const app = applicationsData.find(a => a._id === applicationId);
    setApplication(app || null);
    
    // Load existing delivery if available
    const delivery = getMockData.getDeliveryByApplication(applicationId);
    if (delivery) {
      setFormData({
        links: delivery.links && delivery.links.length > 0 ? delivery.links : [''],
        note: delivery.note || ''
      });
    }
  }, [applicationId]);

  const handleAddLink = () => {
    setFormData(prev => ({
      ...prev,
      links: [...prev.links, '']
    }));
  };

  const handleRemoveLink = (index: number) => {
    setFormData(prev => ({
      ...prev,
      links: prev.links.filter((_, i) => i !== index)
    }));
  };

  const handleLinkChange = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      links: prev.links.map((link, i) => (i === index ? value : link))
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validLinks = formData.links.filter(link => link.trim() !== '');
    
    if (validLinks.length === 0) {
      alert(t('atLeastOneLink'));
      return;
    }
    
    console.log('Uploading delivery:', {
      applicationId,
      links: validLinks,
      note: formData.note
    });
    
    alert(t('deliveryUploaded'));
    router.push(`/${locale}/influencer/applications`);
  };

  if (!application) {
    return <div className="text-center py-8">{t('notFound')}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">{t('upload')}</h2>
          <p className="text-sm text-gray-500 mt-1">
            Application ID: {application._id}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <p className="text-sm text-blue-800">
              {t('infoMessage')}
            </p>
          </div>

          {/* Content Links */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('contentLinks')} *
            </label>
            <div className="space-y-3">
              {formData.links.map((link, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="url"
                    value={link}
                    onChange={(e) => handleLinkChange(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={t('linkPlaceholder')}
                  />
                  {formData.links.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveLink(index)}
                      className="px-3 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition"
                    >
                      {t('remove')}
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleAddLink}
              className="mt-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition text-sm"
            >
              {t('addAnotherLink')}
            </button>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('additionalNotes')}
            </label>
            <textarea
              rows={4}
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('notePlaceholder')}
            />
          </div>

          {/* Revision Note (if applicable) */}
          {application.status === 'REVISION' && application.revisionNote && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-md">
              <p className="text-sm font-medium text-orange-800 mb-1">{t('revisionNote')}:</p>
              <p className="text-sm text-orange-600">{application.revisionNote}</p>
            </div>
          )}

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
            >
              {tCommon('cancel')}
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              {application.status === 'REVISION' ? t('resubmitDelivery') : t('submitDelivery')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
