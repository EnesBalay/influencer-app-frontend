'use client';
import * as Select from '@/components/ui/select';
const currencies = [
  {
    icon: '/svg/flags/tr.svg',
    value: '+90',
    label: '+90',
  },
  {
    icon: '/svg/flags/de.svg',
    value: '+49',
    label: '+49',
  },
  {
    icon: '/svg/flags/us.svg',
    value: '+1',
    label: '+1',
  },
];

export function SelectCountry() {
  return (
    <Select.Root variant='compactForInput' defaultValue='+90'>
      <Select.Trigger>
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        {currencies.map((item) => (
          <Select.Item key={item.value} value={item.value}>
            <Select.ItemIcon
              style={{
                backgroundImage: `url(${item.icon})`,
                borderRadius: '100%',
              }}
            />
            {item.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}

export function formatPhoneNumber(value: string): string {
  const digits = value.replace(/\D/g, '');
  
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
}