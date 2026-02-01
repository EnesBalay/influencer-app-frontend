"use client";

import { RiNotificationLine, RiUserLine, RiLogoutBoxRLine, RiMenuLine } from "@remixicon/react";
import * as Button from "@/components/ui/button";
import * as Dropdown from "@/components/ui/dropdown";
import { useRouter, usePathname } from "next/navigation";
import { getLocalizedPath } from "@/utils/path";
import { useAuth } from "@/contexts/AuthContext";
import { useLogout } from "@/lib/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { ApiError } from "@/lib/api/errors/ApiError";
import { useTranslations } from "next-intl";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname.split("/")[1];
  const { user } = useAuth();
  const { mutate: logout, isPending } = useLogout();
  const { showToast } = useToast();
  const t = useTranslations('auth');

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        showToast({
          message: t('logoutSuccess'),
          status: 'success',
        });
        router.push(getLocalizedPath("/login", locale));
      },
      onError: (err) => {
        const apiError = ApiError.fromUnknownError(err);
        showToast({
          message: apiError.getFormattedMessage(),
          status: 'error',
        });
      },
    });
  };

  return (
    <header className="h-16 bg-bg-white-0 border-b border-stroke-soft-200 px-4 md:px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <Button.Root
          variant="neutral"
          mode="ghost"
          size="small"
          className="lg:hidden p-2!"
          onClick={onMenuClick}
        >
          <RiMenuLine className="w-5 h-5" />
        </Button.Root>
        <h2 className="text-base md:text-lg font-semibold text-text-strong-950">
          Yönetim Paneli
        </h2>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <Button.Root
          variant="neutral"
          mode="ghost"
          size="small"
          className="p-2!"
        >
          <RiNotificationLine className="w-5 h-5" />
        </Button.Root>

        <Dropdown.Root>
          <Dropdown.Trigger asChild>
            <Button.Root
              variant="neutral"
              mode="ghost"
              size="small"
              className="px-2 md:px-3!"
              disabled={isPending}
            >
              <RiUserLine className="w-5 h-5" />
              <span className="hidden sm:inline">{user?.name || 'Admin'}</span>
            </Button.Root>
          </Dropdown.Trigger>
          <Dropdown.Content align="end" className="w-48">
            <Dropdown.Item onSelect={handleLogout} disabled={isPending}>
              <RiLogoutBoxRLine className="w-4 h-4 mr-2" />
              {isPending ? 'Çıkılıyor...' : 'Çıkış Yap'}
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Root>
      </div>
    </header>
  );
}
