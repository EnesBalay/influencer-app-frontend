import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { locales } from "@/i18n/config";
import { Inter as FontSans } from "next/font/google";
import { cn } from "@/utils/cn";
import { Providers } from "../providers";
import "../globals.css";
import { NotificationProvider } from "@/components/ui/notification-provider";
import { SplashWrapper } from "@/components/SplashWrapper";

const inter = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Providing all messages to the client
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={cn(inter.variable, "antialiased")}>
        <SplashWrapper>
          <NextIntlClientProvider messages={messages}>
            <Providers>
              <main>
                {children}
                
                <NotificationProvider />
              </main>
            </Providers>
          </NextIntlClientProvider>
        </SplashWrapper>
      </body>
    </html>
  );
}
