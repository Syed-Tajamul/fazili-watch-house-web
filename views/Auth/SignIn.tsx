"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Icon } from "@iconify/react";
import { useQueryClient } from "@tanstack/react-query";

import { AuthQuery } from "@/apiService";
import { Auth_Query_Key } from "@/apiService/auth/authQuery";
import { setStoredAuthToken } from "@/services/axiosService";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";

import AuthEditorialPanel from "./AuthEditorialPanel";
import AuthTrustFooter from "./AuthTrustFooter";
import GoogleAuthButton from "./GoogleAuthButton";

export interface SignInProps {
  onSwitchToSignUp?: () => void;
}

const SignInContent: React.FC<SignInProps> = ({ onSwitchToSignUp }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { showToast } = useStore();
  const loginMut = AuthQuery.useMutationLogin();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState("");

  React.useEffect(() => {
    const token = searchParams.get("token");
    const error = searchParams.get("error");

    if (token) {
      setStoredAuthToken(token);
      queryClient.invalidateQueries({ queryKey: [Auth_Query_Key.Me] });
      showToast("Signed in with Google successfully!");
      router.replace(AppRoutes.Account);
    } else if (error) {
      if (error === "missing_code") {
        setErrorMessage("Google authorization was cancelled or incomplete.");
      } else {
        setErrorMessage("Google authentication failed. Please try again.");
      }
      router.replace(AppRoutes.Login);
    }
  }, [searchParams, queryClient, router, showToast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    try {
      await loginMut.mutateAsync({ email: email.trim(), password });
      showToast("Signed in successfully to Fazli Watch House.");
      router.push(AppRoutes.Account);
    } catch (err) {
      setErrorMessage(
        (err as { message?: string })?.message ||
          "Invalid email or password. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fafaf8] grid grid-cols-1 lg:grid-cols-2">
      {/* Left Column: Editorial Showcase */}
      <AuthEditorialPanel />

      {/* Right Column: Sign In Container */}
      <div className="flex flex-col justify-between px-6 sm:px-10 md:px-16 lg:px-12 xl:px-20 py-8 min-h-screen">
        {/* Top Navigation */}
        <div className="flex items-center justify-between text-xs text-[#4b5563] pb-6">
          <Link
            href={AppRoutes.Shop}
            className="inline-flex items-center gap-1.5 hover:text-[#111827] font-medium transition-colors"
          >
            <Icon icon="lucide:arrow-left" width={15} height={15} />
            Back to boutique
          </Link>

          <div className="flex items-center gap-5">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 hover:text-[#111827] cursor-pointer"
            >
              <Icon icon="lucide:globe" width={14} height={14} />
              <span>EN</span>
            </button>
            <Link
              href={AppRoutes.Help}
              className="hover:text-[#111827] transition-colors"
            >
              Help
            </Link>
          </div>
        </div>

        {/* Center Card */}
        <div className="my-auto py-8 max-w-[420px] w-full mx-auto">
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-[0.16em] uppercase text-[#6b7280]">
              <Icon icon="lucide:lock" width={13} height={13} className="text-[#4b5563]" />
              <span>Secure Sign In</span>
            </div>

            {/* Header */}
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] mt-3 mb-1">
              Welcome back
            </h1>
            <p className="text-xs text-[#6b7280] mb-6">
              Sign in to track orders, servicing &amp; wishlist.
            </p>

            {/* Error banner */}
            {errorMessage && (
              <div className="p-3 mb-5 rounded-lg bg-[#fdf2f2] border border-[#f8b4b4] text-xs text-[#9b1c1c]">
                {errorMessage}
              </div>
            )}

            {/* Google Authentication */}
            <GoogleAuthButton text="Continue with Google" onError={setErrorMessage} />

            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e5e7eb]" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-wider text-[#9ca3af]">
                <span className="bg-white px-3 font-medium">Or continue with email</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email field */}
              <div>
                <label
                  htmlFor="email-input"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Icon
                    icon="lucide:mail"
                    width={16}
                    height={16}
                    className="absolute left-3.5 text-[#9ca3af] pointer-events-none"
                  />
                  <input
                    id="email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ahmed.fazli@gmail.com"
                    className="w-full bg-white border border-[#d1d5db] focus:border-[#111827] focus:ring-1 focus:ring-[#111827] rounded-lg pl-10 pr-3.5 py-2.5 text-xs text-[#111827] placeholder:text-[#9ca3af] transition-colors outline-none"
                  />
                </div>
              </div>

              {/* Password field */}
              <div>
                <label
                  htmlFor="password-input"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <Icon
                    icon="lucide:lock"
                    width={16}
                    height={16}
                    className="absolute left-3.5 text-[#9ca3af] pointer-events-none"
                  />
                  <input
                    id="password-input"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••"
                    className="w-full bg-white border border-[#d1d5db] focus:border-[#111827] focus:ring-1 focus:ring-[#111827] rounded-lg pl-10 pr-10 py-2.5 text-xs text-[#111827] placeholder:text-[#9ca3af] transition-colors outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 text-[#9ca3af] hover:text-[#374151] cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <Icon
                      icon={showPassword ? "lucide:eye-off" : "lucide:eye"}
                      width={16}
                      height={16}
                    />
                  </button>
                </div>
                <span className="block text-[11px] text-[#9ca3af] mt-1.5">
                  Minimum 8 characters
                </span>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 text-[#374151] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-[#d1d5db] text-[#1c2419] focus:ring-0 accent-[#1c2419] cursor-pointer"
                  />
                  <span className="text-xs">Remember Me</span>
                </label>

                <Link
                  href={AppRoutes.Help}
                  className="text-xs font-medium text-[#111827] underline hover:text-[#374151] transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={loginMut.isPending}
                className="w-full bg-[#182116] hover:bg-[#253322] active:bg-[#121910] text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer shadow-sm disabled:opacity-70 mt-2"
              >
                <span>{loginMut.isPending ? "Signing in..." : "Sign In"}</span>
                {!loginMut.isPending && (
                  <Icon icon="lucide:arrow-right" width={15} height={15} />
                )}
              </button>

              {/* House Warranty Pill */}
              <div className="bg-[#f2f7ec] border border-[#dbe6cf] text-[#4d6635] rounded-lg py-2.5 px-3 flex items-center justify-center gap-2 text-[11px] font-medium text-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#719642] shrink-0" />
                <span>Protected by house warranty &amp; secure checkout</span>
              </div>
            </form>
          </div>

          {/* Switch Link */}
          <div className="text-center mt-6 text-xs text-[#6b7280]">
            Don&apos;t have an account?{" "}
            {onSwitchToSignUp ? (
              <button
                type="button"
                onClick={onSwitchToSignUp}
                className="font-semibold text-[#111827] underline hover:text-[#374151] cursor-pointer ml-1"
              >
                Create one
              </button>
            ) : (
              <Link
                href="/register"
                className="font-semibold text-[#111827] underline hover:text-[#374151] ml-1"
              >
                Create one
              </Link>
            )}
          </div>
        </div>

        {/* Bottom Trust & Legal Footer */}
        <AuthTrustFooter />
      </div>
    </div>
  );
};

export const SignIn: React.FC<SignInProps> = (props) => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#fafaf8] flex items-center justify-center text-xs text-[#9ca3af]">
          Loading...
        </div>
      }
    >
      <SignInContent {...props} />
    </Suspense>
  );
};

export default SignIn;
