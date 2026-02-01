"use client";

import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter, usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        const currentPath = pathname;
        router.push(`/${locale}/login?redirect=${encodeURIComponent(currentPath)}`);
      } else if (user?.name !== 'Gibitur Admin') {
        // Not admin, redirect to home
        router.push(`/${locale}`);
      }
    }
  }, [isAuthenticated, isLoading, user, router, locale, pathname]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg-weak-50">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-text-sub-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || user?.name !== 'Gibitur Admin') {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-bg-weak-50">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col w-full lg:w-auto">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
