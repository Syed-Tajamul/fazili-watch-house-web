"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";

import { AuthQuery } from "@/apiService";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";

import AuthEditorialPanel from "./AuthEditorialPanel";
import AuthTrustFooter from "./AuthTrustFooter";
import GoogleAuthButton from "./GoogleAuthButton";

export interface SignUpProps {
  onSwitchToSignIn?: () => void;
}

export const SignUp: React.FC<SignUpProps> = ({ onSwitchToSignIn }) => {
  const router = useRouter();
  const { showToast } = useStore();
  const registerMut = AuthQuery.useMutationRegister();

  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [agreeTerms, setAgreeTerms] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!firstName.trim()) {
      setErrorMessage("Please enter your first name.");
      return;
    }
    if (!email.trim()) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }
    if (!agreeTerms) {
      setErrorMessage("Please accept the terms and conditions to proceed.");
      return;
    }

    try {
      await registerMut.mutateAsync({
        firstName: firstName.trim(),
        lastName: lastName.trim() || undefined,
        email: email.trim(),
        phone: phone.trim() || undefined,
        password,
      });

      showToast("Account created successfully! You can now sign in.");
      if (onSwitchToSignIn) {
        onSwitchToSignIn();
      } else {
        router.push("/login");
      }
    } catch (err) {
      setErrorMessage(
        (err as { message?: string })?.message ||
          "Could not create account. Please check your details."
      );
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fafaf8] grid grid-cols-1 lg:grid-cols-2">
      {/* Left Column: Editorial Showcase */}
      <AuthEditorialPanel />

      {/* Right Column: Sign Up Container */}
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
        <div className="my-auto py-8 max-w-[440px] w-full mx-auto">
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-[0.16em] uppercase text-[#6b7280]">
              <Icon icon="lucide:user-plus" width={13} height={13} className="text-[#4b5563]" />
              <span>Join The Club</span>
            </div>

            {/* Header */}
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] mt-3 mb-1">
              Create an account
            </h1>
            <p className="text-xs text-[#6b7280] mb-5">
              Experience bespoke servicing, wishlist &amp; priority releases.
            </p>

            {/* Error banner */}
            {errorMessage && (
              <div className="p-3 mb-5 rounded-lg bg-[#fdf2f2] border border-[#f8b4b4] text-xs text-[#9b1c1c]">
                {errorMessage}
              </div>
            )}

            {/* Google Authentication */}
            <GoogleAuthButton text="Continue with Google" onError={setErrorMessage} />

            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e5e7eb]" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-wider text-[#9ca3af]">
                <span className="bg-white px-3 font-medium">Or register with email</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Names side by side */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="first-name"
                    className="block text-xs font-semibold text-[#374151] mb-1"
                  >
                    First Name
                  </label>
                  <input
                    id="first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ahmed"
                    className="w-full bg-white border border-[#d1d5db] focus:border-[#111827] focus:ring-1 focus:ring-[#111827] rounded-lg px-3 py-2 text-xs text-[#111827] placeholder:text-[#9ca3af] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="last-name"
                    className="block text-xs font-semibold text-[#374151] mb-1"
                  >
                    Last Name
                  </label>
                  <input
                    id="last-name"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Fazli"
                    className="w-full bg-white border border-[#d1d5db] focus:border-[#111827] focus:ring-1 focus:ring-[#111827] rounded-lg px-3 py-2 text-xs text-[#111827] placeholder:text-[#9ca3af] outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-xs font-semibold text-[#374151] mb-1"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Icon
                    icon="lucide:mail"
                    width={15}
                    height={15}
                    className="absolute left-3 text-[#9ca3af] pointer-events-none"
                  />
                  <input
                    id="signup-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ahmed.fazli@gmail.com"
                    className="w-full bg-white border border-[#d1d5db] focus:border-[#111827] focus:ring-1 focus:ring-[#111827] rounded-lg pl-9 pr-3 py-2 text-xs text-[#111827] placeholder:text-[#9ca3af] outline-none"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="signup-phone"
                  className="block text-xs font-semibold text-[#374151] mb-1"
                >
                  Phone Number <span className="text-[#9ca3af] font-normal">(Optional)</span>
                </label>
                <div className="relative flex items-center">
                  <Icon
                    icon="lucide:phone"
                    width={15}
                    height={15}
                    className="absolute left-3 text-[#9ca3af] pointer-events-none"
                  />
                  <input
                    id="signup-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 1234567"
                    className="w-full bg-white border border-[#d1d5db] focus:border-[#111827] focus:ring-1 focus:ring-[#111827] rounded-lg pl-9 pr-3 py-2 text-xs text-[#111827] placeholder:text-[#9ca3af] outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="signup-pass"
                  className="block text-xs font-semibold text-[#374151] mb-1"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <Icon
                    icon="lucide:lock"
                    width={15}
                    height={15}
                    className="absolute left-3 text-[#9ca3af] pointer-events-none"
                  />
                  <input
                    id="signup-pass"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-white border border-[#d1d5db] focus:border-[#111827] focus:ring-1 focus:ring-[#111827] rounded-lg pl-9 pr-10 py-2 text-xs text-[#111827] placeholder:text-[#9ca3af] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 text-[#9ca3af] hover:text-[#374151] cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <Icon
                      icon={showPassword ? "lucide:eye-off" : "lucide:eye"}
                      width={15}
                      height={15}
                    />
                  </button>
                </div>
                <span className="block text-[11px] text-[#9ca3af] mt-1">
                  Minimum 8 characters
                </span>
              </div>

              {/* Terms */}
              <div className="pt-1 text-xs">
                <label className="flex items-start gap-2 text-[#374151] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-[#d1d5db] text-[#1c2419] accent-[#1c2419] cursor-pointer"
                  />
                  <span className="text-[11px] text-[#4b5563] leading-relaxed">
                    I agree to the{" "}
                    <Link href={AppRoutes.Returns} className="underline text-[#111827]">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href={AppRoutes.Privacy} className="underline text-[#111827]">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={registerMut.isPending}
                className="w-full bg-[#182116] hover:bg-[#253322] active:bg-[#121910] text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer shadow-sm disabled:opacity-70 mt-2"
              >
                <span>{registerMut.isPending ? "Creating account..." : "Create Account"}</span>
                {!registerMut.isPending && (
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
            Already have an account?{" "}
            {onSwitchToSignIn ? (
              <button
                type="button"
                onClick={onSwitchToSignIn}
                className="font-semibold text-[#111827] underline hover:text-[#374151] cursor-pointer ml-1"
              >
                Sign In
              </button>
            ) : (
              <Link
                href="/login"
                className="font-semibold text-[#111827] underline hover:text-[#374151] ml-1"
              >
                Sign In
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

export default SignUp;
