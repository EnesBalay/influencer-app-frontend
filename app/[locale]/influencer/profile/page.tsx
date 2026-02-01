'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getMockData } from '@/lib/mock-data';
import type { InfluencerProfileResponse } from '@/lib/api/types';

export default function InfluencerProfile() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('influencer');
  const tCommon = useTranslations('common');
  
  const [profile, setProfile] = useState<InfluencerProfileResponse | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    city: '',
    district: '',
    instagram: { username: '', profileUrl: '', followers: 0 as number | undefined },
    tiktok: { username: '', profileUrl: '', followers: 0 as number | undefined },
    categories: [] as string[],
    samples: [] as string[],
    shippingAddress: {
      name: '',
      phone: '',
      city: '',
      district: '',
      address: ''
    }
  });

  useEffect(() => {
    const profileData = getMockData.getInfluencerProfile();
    setProfile(profileData);
    setFormData({
      fullName: profileData.fullName || '',
      city: profileData.city || '',
      district: profileData.district || '',
      instagram: {
        username: profileData.instagram?.username || '',
        profileUrl: profileData.instagram?.profileUrl || '',
        followers: profileData.instagram?.followers
      },
      tiktok: {
        username: profileData.tiktok?.username || '',
        profileUrl: profileData.tiktok?.profileUrl || '',
        followers: profileData.tiktok?.followers
      },
      categories: profileData.categories || [],
      samples: profileData.samples || [],
      shippingAddress: {
        name: profileData.shippingAddress?.name || '',
        phone: profileData.shippingAddress?.phone || '',
        city: profileData.shippingAddress?.city || '',
        district: profileData.shippingAddress?.district || '',
        address: profileData.shippingAddress?.address || ''
      }
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Saving profile:', formData);
    setIsEditing(false);
    if (profile) {
      setProfile({
        ...profile,
        fullName: formData.fullName,
        city: formData.city,
        district: formData.district,
        instagram: formData.instagram,
        tiktok: formData.tiktok,
        categories: formData.categories,
        samples: formData.samples,
        shippingAddress: formData.shippingAddress
      });
    }
  };

  const handleCategoryToggle = (category: string) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const categoryOptions = ['Technology', 'Fashion', 'Lifestyle', 'Beauty', 'Fitness', 'Food', 'Travel', 'Gaming'];

  if (!profile) {
    return <div className="text-center py-8">{tCommon('loading')}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">{t('profile')}</h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            {isEditing ? tCommon('cancel') : tCommon('edit')}
          </button>
        </div>

        <div className="p-6">
          {!isEditing ? (
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('fullName')}</label>
                  <p className="text-gray-900">{profile.fullName || tCommon('notSpecified')}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('city')}</label>
                  <p className="text-gray-900">{profile.city || tCommon('notSpecified')}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('district')}</label>
                  <p className="text-gray-900">{profile.district || tCommon('notSpecified')}</p>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">{t('socialMedia')}</label>
                <div className="space-y-3">
                  {profile.instagram && profile.instagram.username && (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div>
                        <p className="font-medium text-gray-900">Instagram</p>
                        <p className="text-sm text-gray-600">@{profile.instagram.username}</p>
                        {profile.instagram.profileUrl && (
                          <a href={profile.instagram.profileUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                            {t('viewProfile')}
                          </a>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{profile.instagram.followers?.toLocaleString() || 0}</p>
                        <p className="text-xs text-gray-500">{t('followers')}</p>
                      </div>
                    </div>
                  )}

                  {profile.tiktok && profile.tiktok.username && (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div>
                        <p className="font-medium text-gray-900">TikTok</p>
                        <p className="text-sm text-gray-600">@{profile.tiktok.username}</p>
                        {profile.tiktok.profileUrl && (
                          <a href={profile.tiktok.profileUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                            {t('viewProfile')}
                          </a>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{profile.tiktok.followers?.toLocaleString() || 0}</p>
                        <p className="text-xs text-gray-500">{t('followers')}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('categories')}</label>
                <div className="flex flex-wrap gap-2">
                  {profile.categories?.map((category) => (
                    <span key={category} className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-blue-100 text-blue-700">
                      {category}
                    </span>
                  ))}
                  {(!profile.categories || profile.categories.length === 0) && (
                    <p className="text-gray-500">{t('noCategoriesSelected')}</p>
                  )}
                </div>
              </div>

              {/* Samples */}
              {profile.samples && profile.samples.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('samples')}</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {profile.samples.map((sample, index) => (
                      <a key={index} href={sample} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                        {t('sample')} {index + 1}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Shipping Address */}
              {profile.shippingAddress && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('shippingAddress')}</label>
                  <div className="p-4 bg-gray-50 rounded-md space-y-2">
                    {profile.shippingAddress.name && <p className="text-sm text-gray-900"><span className="font-medium">{t('name')}:</span> {profile.shippingAddress.name}</p>}
                    {profile.shippingAddress.phone && <p className="text-sm text-gray-900"><span className="font-medium">{t('phone')}:</span> {profile.shippingAddress.phone}</p>}
                    {profile.shippingAddress.city && <p className="text-sm text-gray-900"><span className="font-medium">{t('city')}:</span> {profile.shippingAddress.city}</p>}
                    {profile.shippingAddress.district && <p className="text-sm text-gray-900"><span className="font-medium">{t('district')}:</span> {profile.shippingAddress.district}</p>}
                    {profile.shippingAddress.address && <p className="text-sm text-gray-900"><span className="font-medium">{t('address')}:</span> {profile.shippingAddress.address}</p>}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('fullName')}</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('city')}</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('district')}</label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Instagram */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instagram</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder={t('username')}
                    value={formData.instagram.username}
                    onChange={(e) => setFormData({ ...formData, instagram: { ...formData.instagram, username: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="number"
                    placeholder={t('followers')}
                    value={formData.instagram.followers || ''}
                    onChange={(e) => setFormData({ ...formData, instagram: { ...formData.instagram, followers: parseInt(e.target.value) || 0 } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="url"
                    placeholder={t('profileUrl')}
                    value={formData.instagram.profileUrl}
                    onChange={(e) => setFormData({ ...formData, instagram: { ...formData.instagram, profileUrl: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* TikTok */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">TikTok</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder={t('username')}
                    value={formData.tiktok.username}
                    onChange={(e) => setFormData({ ...formData, tiktok: { ...formData.tiktok, username: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="number"
                    placeholder={t('followers')}
                    value={formData.tiktok.followers || ''}
                    onChange={(e) => setFormData({ ...formData, tiktok: { ...formData.tiktok, followers: parseInt(e.target.value) || 0 } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="url"
                    placeholder={t('profileUrl')}
                    value={formData.tiktok.profileUrl}
                    onChange={(e) => setFormData({ ...formData, tiktok: { ...formData.tiktok, profileUrl: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('categories')}</label>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryToggle(category)}
                      className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                        formData.categories.includes(category)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('shippingAddress')}</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder={t('name')}
                    value={formData.shippingAddress.name}
                    onChange={(e) => setFormData({ ...formData, shippingAddress: { ...formData.shippingAddress, name: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="tel"
                    placeholder={t('phone')}
                    value={formData.shippingAddress.phone}
                    onChange={(e) => setFormData({ ...formData, shippingAddress: { ...formData.shippingAddress, phone: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder={t('city')}
                    value={formData.shippingAddress.city}
                    onChange={(e) => setFormData({ ...formData, shippingAddress: { ...formData.shippingAddress, city: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder={t('district')}
                    value={formData.shippingAddress.district}
                    onChange={(e) => setFormData({ ...formData, shippingAddress: { ...formData.shippingAddress, district: e.target.value } })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder={t('address')}
                    value={formData.shippingAddress.address}
                    onChange={(e) => setFormData({ ...formData, shippingAddress: { ...formData.shippingAddress, address: e.target.value } })}
                    className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
                >
                  {tCommon('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  {tCommon('save')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
