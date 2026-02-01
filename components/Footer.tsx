"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  RiInstagramFill,
  RiTwitterXLine,
} from "@remixicon/react";
import Image from "next/image";
import { getLocalizedPath } from "@/utils/path";
import { useTranslations } from "next-intl";

export default function Footer() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1];
  const t = useTranslations("footer");

  return (
    <footer className="w-full border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 py-12 -mb-[100px] md:-mb-[350px] relative z-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-2">
          {/* Logo Column */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <Link href={getLocalizedPath("/", locale)}>
             <h1><strong>Influencer App</strong></h1>
            </Link>
          </div>

          {/* Turlar Column */}
          <div>
            <h3 className="text-text-soft-400 font-medium mb-4 text-label-sm">
              {t("tours")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href={getLocalizedPath("/tours?type=lastSeats", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("lastSeats")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath("/tours?type=popularTours", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("popularTours")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath("/tours?type=campaignTours", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("campaignTours")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath("/tours?type=visaFreeTours", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("visaFreeTours")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kurumsal Column */}
          <div>
            <h3 className="text-text-soft-400 font-medium mb-4 text-label-sm">
              {t("corporate")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href={getLocalizedPath("/about", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath("/contact", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Yasal Column */}
          <div>
            <h3 className="text-text-soft-400 font-medium mb-4 text-label-sm">
              {t("legal")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href={getLocalizedPath("/terms-of-use", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("termsOfUse")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath("/privacy-policy", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath("/data-protection", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("dataProtection")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath("/cookie-policy", locale)}
                  className="text-text-sub-600 hover:text-text-strong-950 text-sm"
                >
                  {t("cookiePolicy")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-stroke-soft-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/gibitur"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-soft-400 hover:text-text-strong-950 transition-colors"
            >
              <RiInstagramFill size={20} />
            </a>
            <a
              href="https://twitter.com/gibitur"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-soft-400 hover:text-text-strong-950 transition-colors"
            >
              <RiTwitterXLine size={20} />
            </a>
          </div>
          <p className="text-text-soft-400 text-sm text-center sm:text-right">
            {t("copyright")}
          </p>
        </div>
      </div>
      <Image
        src="/images/homepage-carousel-bg.png"
        alt="Description"
        width={1600}
        height={722}
        className="w-full z-0 relative"
      />
    </footer>
  );
}
