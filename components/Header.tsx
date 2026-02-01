"use client";

import LanguageSelector from "@/components/custom/LanguageSelector";
import HeaderDropdown from "@/components/HeaderDropdown";
import * as Button from "@/components/ui/button";
import * as Avatar from "@/components/ui/avatar";
import * as Dropdown from "@/components/ui/dropdown";
import {
  RiMenuLine,
  RiCloseLine,
  RiUser3Line,
  RiLogoutBoxLine,
} from "@remixicon/react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { getLocalizedPath } from "@/utils/path";
import { useAuth } from "@/contexts/AuthContext";
import { useLogout } from "@/lib/hooks/useAuth";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("header");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, isLoading } = useAuth();
  const { mutate: logoutMutation, isPending: isLoggingOut } = useLogout();

  // Extract locale from pathname
  const locale = pathname.split("/")[1];

  const handleLogout = () => {
    logoutMutation();
  };

  // Kullanıcının baş harflerini al
  const getUserInitials = () => {
    if (!user?.name) return "U";
    const names = user.name.split(" ");
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    }
    return user.name[0].toUpperCase();
  };

  return (
    <header className="w-full border-b border-slate-200 bg-white shadow-sm sticky top-0 left-0 z-50">
      <div className="max-w-[1920px] mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo Area - Left Side */}
        <Link href={getLocalizedPath("/", locale)} className="shrink-0">
          {/* Logo placeholder for user to add */}
         <h1><strong>Influencer App</strong></h1>
        </Link>

        {/* Navigation Dropdowns - Center - Hidden on mobile */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-4 flex-1 justify-start ms-18">
          {/* Turlar Dropdown */}
          <HeaderDropdown
            trigger={t("tours")}
            label={t("featured")}
            items={[
              {
                label: t("lastSeats"),
                href: getLocalizedPath("/tours?type=lastSeats", locale),
              },
              {
                label: t("campaignTours"),
                href: getLocalizedPath("/tours?type=campaignTours", locale),
              },
              {
                label: t("popularTours"),
                href: getLocalizedPath("/tours?type=popularTours", locale),
              },
              {
                label: t("visaFreeTours"),
                href: getLocalizedPath("/tours?type=visaFreeTours", locale),
              },
              {
                label: t("allTours"),
                href: getLocalizedPath("/tours", locale),
              },
            ]}
          />

          {/* Hakkımızda Link */}
          <Link
            href={getLocalizedPath("/about", locale)}
            className="text-slate-700 hover:text-slate-900 font-medium cursor-pointer hover:bg-bg-weak-50 px-2 py-1.5 rounded-10"
          >
            {t("about")}
          </Link>

          {/* İletişim Link */}
          <Link
            href={getLocalizedPath("/contact", locale)}
            className="text-slate-700 hover:text-slate-900 font-medium cursor-pointer hover:bg-bg-weak-50 px-2 py-1.5 rounded-10"
          >
            {t("contact")}
          </Link>
        </nav>

        {/* Right Side - Desktop */}
        <div className="hidden lg:flex items-center gap-2">
          <LanguageSelector />

          {isAuthenticated && user ? (
            // Kullanıcı giriş yapmışsa avatar ve dropdown göster
            <Dropdown.Root>
              <Dropdown.Trigger asChild>
                <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-bg-weak-50 transition-colors">
                  <Avatar.Root size="32" color="blue">
                    {getUserInitials()}
                  </Avatar.Root>
                  <span className="text-sm font-medium text-text-strong-950">
                    {user.name}
                  </span>
                </button>
              </Dropdown.Trigger>
              <Dropdown.Content className="w-auto min-w-[200px]" align="end">
                <Dropdown.Label>Hesabım</Dropdown.Label>
                {/* <Dropdown.Item
                  onClick={() => router.push(getLocalizedPath("/profile", locale))}
                >
                  <RiUser3Line className="w-4 h-4 mr-2" />
                  Profilim
                </Dropdown.Item> */}
                <Dropdown.Separator />
                <Dropdown.Item
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="text-error-base"
                >
                  <RiLogoutBoxLine className="w-4 h-4 mr-2" />
                  {isLoggingOut ? "Çıkış yapılıyor..." : "Çıkış Yap"}
                </Dropdown.Item>
              </Dropdown.Content>
            </Dropdown.Root>
          ) : (
            // Kullanıcı giriş yapmamışsa login/register butonları göster
            <>
              <Button.Root
                onClick={() => {
                  router.push(getLocalizedPath("/register", locale));
                }}
                variant="neutral"
                size="small"
                className="px-4 cursor-pointer bg-white border border-slate-300 text-text-sub-600 hover:text-white min-w-[100px]"
              >
                {t("register")}
              </Button.Root>
              <Button.Root
                onClick={() => {
                  router.push(getLocalizedPath("/login", locale));
                }}
                variant="primary"
                size="small"
                className="px-4 cursor-pointer min-w-[100px]"
              >
                {t("login")}
              </Button.Root>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-slate-700 hover:text-slate-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <RiCloseLine className="w-6 h-6" />
          ) : (
            <RiMenuLine className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1">
            {/* Turlar Dropdown */}
            <HeaderDropdown
              trigger={t("tours")}
              label={t("featured")}
              items={[
                {
                  label: t("lastSeats"),
                  href: getLocalizedPath("/tours?type=lastSeats", locale),
                },
                {
                  label: t("campaignTours"),
                  href: getLocalizedPath("/tours?type=campaignTours", locale),
                },
                {
                  label: t("popularTours"),
                  href: getLocalizedPath("/tours?type=popularTours", locale),
                },
                {
                  label: t("visaFreeTours"),
                  href: getLocalizedPath("/tours?type=visaFreeTours", locale),
                },
                {
                  label: t("allTours"),
                  href: getLocalizedPath("/tours", locale),
                },
              ]}
            />

            {/* Hakkımızda Link */}
            <a
              href={getLocalizedPath("/about", locale)}
              className="text-slate-700 hover:text-slate-900 font-medium cursor-pointer  px-2 py-1.5"
            >
              {t("about")}
            </a>

            {/* İletişim Link */}
            <a
              href={getLocalizedPath("/contact", locale)}
              className="text-slate-700 hover:text-slate-900 font-medium cursor-pointer  px-2 py-1.5"
            >
              {t("contact")}
            </a>

            {/* Mobile Actions */}
            <div className="flex flex-col gap-3 pt-4 border-t border-slate-200">
              <LanguageSelector />

              {isAuthenticated && user ? (
                // Kullanıcı giriş yapmışsa profil ve çıkış göster
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 px-3 py-2 bg-bg-weak-50 rounded-lg">
                    <Avatar.Root size="40" color="blue">
                      {getUserInitials()}
                    </Avatar.Root>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-text-strong-950">
                        {user.name}
                      </span>
                      <span className="text-xs text-text-soft-400">
                        {user.role === "admin" ? "Yönetici" : "Kullanıcı"}
                      </span>
                    </div>
                  </div>
                  <Button.Root
                    onClick={() => {
                      router.push(getLocalizedPath("/profile", locale));
                      setMobileMenuOpen(false);
                    }}
                    variant="neutral"
                    size="small"
                    className="w-full cursor-pointer"
                  >
                    <RiUser3Line className="w-4 h-4 mr-2" />
                    Profilim
                  </Button.Root>
                  <Button.Root
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    variant="primary"
                    size="small"
                    className="w-full cursor-pointer bg-error-base hover:bg-error-600"
                  >
                    <RiLogoutBoxLine className="w-4 h-4 mr-2" />
                    {isLoggingOut ? "Çıkış yapılıyor..." : "Çıkış Yap"}
                  </Button.Root>
                </div>
              ) : (
                // Kullanıcı giriş yapmamışsa login/register butonları göster
                <>
                  <Button.Root
                    onClick={() => {
                      router.push(getLocalizedPath("/register", locale));
                      setMobileMenuOpen(false);
                    }}
                    variant="neutral"
                    size="small"
                    className="w-full cursor-pointer bg-white border border-slate-300 text-text-sub-600 min-w-[100px]"
                  >
                    {t("register")}
                  </Button.Root>
                  <Button.Root
                    onClick={() => {
                      router.push(getLocalizedPath("/login", locale));
                      setMobileMenuOpen(false);
                    }}
                    variant="primary"
                    size="small"
                    className="w-full cursor-pointer min-w-[100px]"
                  >
                    {t("login")}
                  </Button.Root>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
