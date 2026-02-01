"use client";

import { useLogin, useRegister, useLogout } from "@/lib/hooks/useAuth";
import { useState } from "react";
import { ApiError } from "@/lib/api/errors/ApiError";
import { useTranslations } from 'next-intl';
import { useToast } from '@/hooks/use-toast';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { getLocalizedPath } from '@/utils/path';
import * as FancyButton from "./ui/fancy-button";
import * as Input from "./ui/input";
import * as Label from "./ui/label";
import {
  RiEyeLine,
  RiEyeOffLine,
  RiLock2Line,
  RiMailLine,
} from "@remixicon/react";
import Link from "next/link";

/**
 * Login Form Componenti - useLogin hook'unun gerçek kullanım örneği
 */
export function LoginForm() {
  const t = useTranslations('auth');
  const tSocial = useTranslations('socialLogin');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Get redirect URL from query params
  const redirectUrl = searchParams.get('redirect');
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const { mutateAsync, isPending } = useLogin();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await mutateAsync(formData);
      showToast({
        message: t('loginSuccess'),
        status: 'success',
      });
      
      // Redirect to original URL or home
      if (redirectUrl) {
        router.push(redirectUrl);
      } else {
        router.push(`/${locale}`);
      }
    } catch (err) {
      const apiError = ApiError.fromUnknownError(err);
      showToast({
        message: apiError.getFormattedMessage(),
        status: 'error',
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[540px] p-6 md:p-5 rounded-2xl shadow border border-stroke-soft-200 bg-slate-0"
    >
      {/* Header */}
      <div className="flex flex-col items-center mb-8">
        <h1 className="text-title-h5 mb-2 text-stroke-strong-950 mt-4">{t('welcomeBack')}</h1>
        <p className="text-slate-600">
          {t('loginDescription')}
        </p>
      </div>

      {/* Email Input */}
      <div className="mb-4">
        <Label.Root htmlFor="email" className="mb-2">
          {t('email')}
          <Label.Asterisk />
        </Label.Root>
        <Input.Root>
          <Input.Wrapper>
            <Input.Icon as={RiMailLine} />
            <Input.Input
              id="email"
              name="email"
              type="email"
              placeholder={t('emailPlaceholder')}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Input.Wrapper>
        </Input.Root>
      </div>

      {/* Password Input */}
      <div className="mb-6">
        <Label.Root htmlFor="password" className="mb-2">
          {t('password')}
          <Label.Asterisk />
        </Label.Root>
        <Input.Root>
          <Input.Wrapper>
            <Input.Icon as={RiLock2Line} />
            <Input.Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder={t('passwordPlaceholder')}
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button type="button" onClick={() => setShowPassword((s) => !s)}>
              {showPassword ? (
                <RiEyeOffLine className="size-5 text-text-soft-400 group-has-[disabled]:text-text-disabled-300" />
              ) : (
                <RiEyeLine className="size-5 text-text-soft-400 group-has-[disabled]:text-text-disabled-300" />
              )}
            </button>
          </Input.Wrapper>
        </Input.Root>
      </div>

      {/* Register Button */}
      <FancyButton.Root
        variant="primary"
        size="medium"
        disabled={isPending}
        className="w-full mb-6"
        type="submit"
      >
        {isPending ? `${t('loginButton')}...` : t('loginButton')}
      </FancyButton.Root>

      {/* Sign Up Link */}
      <p className="text-center text-slate-600">
        {t('noAccount')}{" "}
        <Link
          href={`/${locale}/register`}
          className="text-blue-600 hover:underline font-medium"
        >
          {t('createAccount')}
        </Link>
      </p>
    </form>
  );
}

/**
 * Logout Button Componenti
 */
export function LogoutButton() {
  const { showToast } = useToast();
  const { mutate, isPending } = useLogout();
  const t = useTranslations('auth');

  const handleLogout = () => {
    mutate(undefined, {
      onSuccess: () => {
        showToast({
          message: t('logoutSuccess'),
          status: 'success',
        });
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
    <button
      onClick={handleLogout}
      disabled={isPending}
      className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white rounded-lg transition"
    >
      {isPending ? "Çıkılıyor..." : "Çıkış Yap"}
    </button>
  );
}
