"use client";

import * as React from "react";
import { RiGlobalLine } from "@remixicon/react";
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { locales, localeNames, type Locale } from '@/i18n/config';

import * as Select from "@/components/ui/select";

export default function LanguageSelector() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (newLocale: string) => {
    // Remove current locale from pathname
    const segments = pathname.split('/');
    segments[1] = newLocale; // Replace locale segment
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <Select.Root 
      variant="inline" 
      value={locale}
      onValueChange={handleLocaleChange}
    >
      <Select.Trigger>
        <Select.Value
          placeholder={
            <div className="flex items-center">
              <Select.TriggerIcon as={RiGlobalLine} /> 
              {localeNames[locale as Locale]}
            </div>
          }
        />
      </Select.Trigger>
      <Select.Content>
        {locales.map((loc) => (
          <Select.Item key={loc} value={loc}>
            <RiGlobalLine />
            {localeNames[loc]}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}