import type { Metadata } from "next";
import { Inter as FontSans } from 'next/font/google';
import { cn } from "@/utils/cn";
import './globals.css';

const inter = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Influencer App',
  description: 'Influencer App - Frontend Application',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
