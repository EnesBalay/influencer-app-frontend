// Tüm sayfalarda kullanılacak ortak helper hook

import { useTranslations as useNextIntlTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

export function usePageTranslations(namespace: string) {
  const t = useNextIntlTranslations(namespace);
  const tCommon = useNextIntlTranslations('common');
  const tJob = useNextIntlTranslations('job');
  const tApplication = useNextIntlTranslations('application');
  const tDelivery = useNextIntlTranslations('delivery');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  return {
    t,
    tCommon,
    tJob,
    tApplication,
    tDelivery,
    locale
  };
}
