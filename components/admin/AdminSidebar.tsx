"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  RiDashboardLine,
  RiMapPinLine,
  RiCalendarLine,
  RiUserLine,
  RiSettingsLine,
  RiCloseLine,
} from "@remixicon/react";
import { cn } from "@/utils/cn";
import { getLocalizedPath } from "@/utils/path";
import * as Button from "@/components/ui/button";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: RiDashboardLine,
  },
  {
    href: "/admin/tours",
    label: "Turlar",
    icon: RiMapPinLine,
  },
  {
    href: "/admin/bookings",
    label: "Rezervasyonlar",
    icon: RiCalendarLine,
  },
  {
    href: "/admin/users",
    label: "Kullanıcılar",
    icon: RiUserLine,
  },
  {
    href: "/admin/settings",
    label: "Ayarlar",
    icon: RiSettingsLine,
  },
];

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const locale = pathname.split("/")[1];

  // Close sidebar on navigation in mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        onClose();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [onClose]);

  const isActive = (href: string) => {
    if (href === "/admin") {
      return (
        pathname === "/admin" ||
        pathname === "/tr/admin" ||
        pathname === "/en/admin"
      );
    }
    return pathname?.includes(href);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 w-64 bg-bg-white-0 border-r border-stroke-soft-200 h-screen flex flex-col z-50 transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-4 md:p-6 border-b border-stroke-soft-200 flex items-center justify-between">
          <img src="/svg/logo.svg" alt="Gibitur Logo" className="h-6 md:h-8" />
          <Button.Root
            variant="neutral"
            mode="ghost"
            size="small"
            className="lg:hidden p-2!"
            onClick={onClose}
          >
            <RiCloseLine className="w-5 h-5" />
          </Button.Root>
        </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={getLocalizedPath(item.href, locale)}
              onClick={() => {
                if (window.innerWidth < 1024) {
                  onClose();
                }
              }}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                active
                  ? "bg-bg-primary-50 text-text-primary-600 font-medium"
                  : "text-text-sub-600 hover:bg-bg-weak-50 hover:text-text-strong-950"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

        <div className="p-4 border-t border-stroke-soft-200">
          <div className="text-xs text-text-sub-600">© 2025 Gibitur</div>
        </div>
      </aside>
    </>
  );
}
