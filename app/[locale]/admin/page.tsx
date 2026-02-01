"use client";

import { 
  RiMapPinLine, 
  RiCalendarLine, 
  RiUserLine, 
  RiMoneyDollarCircleLine,
  RiArrowRightSLine 
} from "@remixicon/react";
import * as Button from "@/components/ui/button";
import * as Badge from "@/components/ui/badge";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocalizedPath } from "@/utils/path";

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: "up" | "down";
  icon: React.ComponentType<{ className?: string }>;
  color: "primary" | "success" | "warning" | "info";
}

function StatCard({ title, value, change, trend, icon: Icon, color }: StatCardProps) {
  const colorClasses = {
    primary: "bg-bg-primary-50 text-text-primary-600",
    success: "bg-green-50 text-green-600",
    warning: "bg-yellow-50 text-yellow-600",
    info: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="bg-bg-white-0 rounded-lg border border-stroke-soft-200 shadow-sm">
      <div className="flex flex-col-reverse">
        <div className="p-4 sm:p-6">
          <p className="text-text-sub-600 text-xs sm:text-sm mb-1 sm:mb-2">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-text-strong-950 mb-2">{value}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge.Root 
              variant="light"
              color={trend === "up" ? "green" : "red"}
            >
              {change}
            </Badge.Root>
            <span className="text-xs text-text-sub-600">son 30 gün</span>
          </div>
        </div>
        <div className="flex justify-end p-4 sm:p-6 sm:pb-0">
          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

interface RecentTour {
  id: number;
  title: string;
  location: string;
  status: "published" | "draft" | "archived";
  bookings: number;
  revenue: string;
}

function RecentToursTable({ locale }: { locale: string }) {
  const recentTours: RecentTour[] = [
    {
      id: 1,
      title: "Kapadokya Balon Turu",
      location: "Nevşehir",
      status: "published",
      bookings: 45,
      revenue: "45.000₺",
    },
    {
      id: 2,
      title: "Pamukkale Antik Kent",
      location: "Denizli",
      status: "published",
      bookings: 32,
      revenue: "28.800₺",
    },
    {
      id: 3,
      title: "Efes Antik Kenti",
      location: "İzmir",
      status: "draft",
      bookings: 0,
      revenue: "0₺",
    },
    {
      id: 4,
      title: "Antalya Tekne Turu",
      location: "Antalya",
      status: "published",
      bookings: 28,
      revenue: "19.600₺",
    },
    {
      id: 5,
      title: "İstanbul Boğaz Turu",
      location: "İstanbul",
      status: "archived",
      bookings: 156,
      revenue: "124.800₺",
    },
  ];

  const getStatusBadge = (status: RecentTour["status"]) => {
    switch (status) {
      case "published":
        return <Badge.Root variant="light" color="green">Yayında</Badge.Root>;
      case "draft":
        return <Badge.Root variant="light" color="gray">Taslak</Badge.Root>;
      case "archived":
        return <Badge.Root variant="light" color="red">Arşivlendi</Badge.Root>;
    }
  };

  return (
    <div className="bg-bg-white-0 rounded-lg border border-stroke-soft-200">
      <div className="p-4 sm:p-6 border-b border-stroke-soft-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-text-strong-950">Son Eklenen Turlar</h3>
          <p className="text-xs sm:text-sm text-text-sub-600 mt-1">En son eklenen ve güncellenen turlar</p>
        </div>
        <Link href={getLocalizedPath("/admin/tours", locale)}>
          <Button.Root variant="neutral" mode="ghost" size="small">
            <span className="hidden sm:inline">Tümünü Gör</span>
            <span className="sm:hidden">Tümü</span>
            <Button.Icon as={RiArrowRightSLine} />
          </Button.Root>
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-bg-weak-50 border-b border-stroke-soft-200">
            <tr>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-text-sub-600 uppercase tracking-wider">
                Tur Adı
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-text-sub-600 uppercase tracking-wider hidden md:table-cell">
                Lokasyon
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-text-sub-600 uppercase tracking-wider">
                Durum
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-text-sub-600 uppercase tracking-wider hidden lg:table-cell">
                Rezervasyonlar
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-text-sub-600 uppercase tracking-wider hidden sm:table-cell">
                Gelir
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg-white-0 divide-y divide-stroke-soft-200">
            {recentTours.map((tour) => (
              <tr key={tour.id} className="hover:bg-bg-weak-50 transition-colors">
                <td className="px-3 sm:px-6 py-4">
                  <div className="text-xs sm:text-sm font-medium text-text-strong-950">{tour.title}</div>
                  <div className="text-xs text-text-sub-600 md:hidden">{tour.location}</div>
                </td>
                <td className="px-3 sm:px-6 py-4 hidden md:table-cell">
                  <div className="text-sm text-text-sub-600">{tour.location}</div>
                </td>
                <td className="px-3 sm:px-6 py-4">
                  {getStatusBadge(tour.status)}
                </td>
                <td className="px-3 sm:px-6 py-4 hidden lg:table-cell">
                  <div className="text-sm text-text-strong-950">{tour.bookings}</div>
                </td>
                <td className="px-3 sm:px-6 py-4 hidden sm:table-cell">
                  <div className="text-xs sm:text-sm font-medium text-text-strong-950">{tour.revenue}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1];
  
  const stats = [
    {
      title: "Toplam Turlar",
      value: 48,
      change: "+12%",
      trend: "up" as const,
      icon: RiMapPinLine,
      color: "primary" as const,
    },
    {
      title: "Aktif Rezervasyonlar",
      value: 324,
      change: "+8%",
      trend: "up" as const,
      icon: RiCalendarLine,
      color: "success" as const,
    },
    {
      title: "Toplam Kullanıcılar",
      value: 1248,
      change: "+23%",
      trend: "up" as const,
      icon: RiUserLine,
      color: "info" as const,
    },
    {
      title: "Aylık Gelir",
      value: "₺124.5K",
      change: "-2%",
      trend: "down" as const,
      icon: RiMoneyDollarCircleLine,
      color: "warning" as const,
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-text-strong-950">Dashboard</h1>
          <p className="text-text-sub-600 text-sm sm:text-base mt-1">Hoş geldiniz! İşte genel bakış</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <RecentToursTable locale={locale} />
    </div>
  );
}
