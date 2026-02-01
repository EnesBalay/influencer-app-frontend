"use client";
import { useRegister } from "@/lib/hooks/useAuth";
import { useState } from "react";
import { ApiError } from "@/lib/api/errors/ApiError";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import * as FancyButton from "./ui/fancy-button";
import * as Input from "./ui/input";
import * as Label from "./ui/label";
import * as Checkbox from "./ui/checkbox";
import {
  RiEyeLine,
  RiEyeOffLine,
  RiLock2Line,
  RiMailLine,
  RiUser6Line,
} from "@remixicon/react";
import Image from "next/image";
import { formatPhoneNumber, SelectCountry } from "./custom/PhoneInput";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export function RegisterForm() {
  const t = useTranslations("auth");
  const tSocial = useTranslations("socialLogin");
  const pathname = usePathname();
  const locale = pathname.split("/")[1];
  const router = useRouter();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [phone, setPhone] = useState("");

  const { mutateAsync, isPending } = useRegister();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError(t("passwordsMismatch"));
      return;
    }

    try {
      // Backend'e name göndermemiz gerekiyor
      await mutateAsync({
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
      });

      // Show success toast and redirect to homepage
      showToast({
        message: t("registrationSuccess"),
        status: "success",
      });
      router.push(`/${locale}`);
    } catch (err) {
      // Hata toast ile gösterildiği için burada sadece local error state'i güncelliyoruz
      const apiError = ApiError.fromUnknownError(err);
      showToast({
        message: apiError.getFormattedMessage(),
        status: "error",
      });
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[540px] p-6 md:p-5 rounded-2xl shadow border border-stroke-soft-200 bg-slate-0"
    >
      {/* Header */}
      <div className="flex flex-col items-center mb-8">
        <h1 className="text-title-h5 mb-2 text-stroke-strong-950">
          {t("createAccountTitle")}
        </h1>
        <p className="text-slate-600">{t("registerDescription")}</p>
      </div>
      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Name Fields */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <Label.Root htmlFor="firstName" className="mb-2">
            {t("firstName")}
            <Label.Asterisk />
          </Label.Root>
          <Input.Root>
            <Input.Wrapper>
              <Input.Icon as={RiUser6Line} />
              <Input.Input
                id="firstName"
                name="firstName"
                type="text"
                placeholder={t("firstNamePlaceholder")}
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </Input.Wrapper>
          </Input.Root>
        </div>
        <div>
          <Label.Root htmlFor="lastName" className="mb-2">
            {t("lastName")}
            <Label.Asterisk />
          </Label.Root>
          <Input.Root>
            <Input.Wrapper>
              <Input.Icon as={RiUser6Line} />
              <Input.Input
                id="lastName"
                name="lastName"
                type="text"
                placeholder={t("lastNamePlaceholder")}
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </Input.Wrapper>
          </Input.Root>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Email Input */}
        <div>
          <Label.Root htmlFor="email" className="mb-2">
            {t("email")}
            <Label.Asterisk />
          </Label.Root>
          <Input.Root>
            <Input.Wrapper>
              <Input.Icon as={RiMailLine} />
              <Input.Input
                id="email"
                name="email"
                type="email"
                placeholder={t("emailPlaceholder")}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Input.Wrapper>
          </Input.Root>
        </div>
        {/* Phone Number Input */}
        <div>
          <Label.Root htmlFor="phoneNumber" className="mb-2">
            {t("phone")}
            <Label.Asterisk />
          </Label.Root>
          <Input.Root>
            <SelectCountry />
            <Input.Wrapper>
              <Input.Input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder={t("phonePlaceholder")}
                value={phone}
                onChange={handlePhoneChange}
                maxLength={14}
              />
            </Input.Wrapper>
          </Input.Root>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Password Input */}
        <div>
          <Label.Root htmlFor="password" className="mb-2">
            {t("password")}
            <Label.Asterisk />
          </Label.Root>
          <Input.Root>
            <Input.Wrapper>
              <Input.Icon as={RiLock2Line} />
              <Input.Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder={t("passwordPlaceholder")}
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

        {/* Confirm Password Input */}
        <div>
          <Label.Root htmlFor="confirmPassword" className="mb-2">
            {t("passwordAgain")}
            <Label.Asterisk />
          </Label.Root>
          <Input.Root>
            <Input.Wrapper>
              <Input.Icon as={RiLock2Line} />
              <Input.Input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder={t("passwordAgainPlaceholder")}
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((s) => !s)}
              >
                {showConfirmPassword ? (
                  <RiEyeOffLine className="size-5 text-text-soft-400 group-has-[disabled]:text-text-disabled-300" />
                ) : (
                  <RiEyeLine className="size-5 text-text-soft-400 group-has-[disabled]:text-text-disabled-300" />
                )}
              </button>
            </Input.Wrapper>
          </Input.Root>
        </div>
      </div>
      {/* Checkbox */}
      <div className="mb-8 flex items-start gap-3">
        <Checkbox.Root
          id="terms"
          checked={termsAccepted}
          onCheckedChange={(checked) => setTermsAccepted(checked === true)}
          className="mt-1"
        />
        <label
          // htmlFor="terms"
          className="text-sm text-text-soft-400 leading-relaxed"
        >
          <Link href={`/${locale}/terms-of-use`} className="text-blue-500 hover:underline" target="_blank">
            {t("termsOfUse")}
          </Link>{" "}
          {t("and")}{" "}
          <Link href={`/${locale}/privacy-notice`} className="text-blue-500 hover:underline" target="_blank">
            {t("privacyNotice")}
          </Link>{" "}
          {t("acceptTerms")}
          <Link href={`/${locale}/data-protection`} className="text-blue-500 hover:underline ml-1" target="_blank">
            {t("dataProtection")}
          </Link>{" "}
          {t("and")}{" "}
          <Link href={`/${locale}/privacy-policy`} className="text-blue-500 hover:underline" target="_blank">
            {t("privacyPolicy")}
          </Link>{" "}
          {t("readPolicies")}
        </label>
      </div>

      {/* Register Button */}
      <FancyButton.Root
        variant="primary"
        size="medium"
        disabled={!termsAccepted || isPending}
        className="w-full mb-6"
        type="submit"
      >
        {isPending ? `${t("registerButton")}...` : t("registerButton")}
      </FancyButton.Root>

      {/* Sign In Link */}
      <p className="text-center text-slate-600">
        {t("haveAccount")}{" "}
        <Link
          href={`/${locale}/login`}
          className="text-blue-600 hover:underline font-medium"
        >
          {t("signIn")}
        </Link>
      </p>
    </form>
  );
}
