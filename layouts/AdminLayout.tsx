"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";

import { AuthQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import { Div, FlexColumn, Img } from "@/components/general/BaseComponents";
import Input from "@/components/Inputs/Input";
import { useStore } from "@/providers/StoreProvider";
import { AdminNavItems, AppRoutes } from "@/routes/routes";
import type { ReactChildren } from "@/types";
import { cn } from "@/utils/helper";

const AdminNavList: React.FC<{ activePath?: string }> = ({
  activePath = "",
}) => (
  <nav
    aria-label="Admin navigation"
    className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar md:overflow-visible"
  >
    {AdminNavItems.map((item) => {
      const isActive =
        activePath === item.href ||
        activePath.startsWith(`${item.href}/`) ||
        (activePath === AppRoutes.Admin && item.tab === "overview");
      return (
        <Link
          key={item.tab}
          href={item.href}
          className={cn(
            "px-3 py-2 text-xs flex items-center gap-2.5 rounded-[5px] whitespace-nowrap shrink-0 transition-colors",
            isActive
              ? "bg-lime text-ink font-semibold"
              : "text-[#c6cdba] hover:bg-white/10 hover:text-white"
          )}
        >
          <Icon icon={item.icon} width={16} height={16} className="shrink-0" />
          <span>{item.label}</span>
        </Link>
      );
    })}
  </nav>
);

const ActiveAdminNavList: React.FC = () => {
  const pathname = usePathname();
  return <AdminNavList activePath={pathname} />;
};

const AdminLayout: React.FC<ReactChildren> = ({ children }) => {
  const { authUser } = useStore();
  const loginMut = AuthQuery.useMutationLogin();
  const logoutMut = AuthQuery.useMutationLogout();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loginError, setLoginError] = React.useState("");

  const isAdmin =
    authUser?.role === "admin" || authUser?.role === "superadmin";

  if (!isAdmin) {
    const handleAdminSignIn = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoginError("");
      try {
        await loginMut.mutateAsync({ email, password });
      } catch (err) {
        setLoginError(
          (err as { message?: string })?.message ||
            "Admin authentication failed. Please check your credentials and try again."
        );
      }
    };

    return (
      <div className="min-h-screen bg-surface-admin flex items-center justify-center p-6">
        <FlexColumn className="max-w-[460px] w-full bg-white border border-border-cream rounded-[5px] p-8 gap-4">
          <Link
            href={AppRoutes.Home}
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-[-0.04em] text-ink"
          >
            <Img
              src="/assets/favicon.svg"
              alt=""
              className="w-9 h-9 rounded-lg"
            />
            <span>Fazli Watch House</span>
          </Link>

          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Admin sign in
          </h1>
          <p className="text-xs text-olive leading-relaxed">
            {authUser
              ? `Signed in as ${authUser.email} (${authUser.role}). Admin or superadmin role is required.`
              : "Sign in with an authorized admin account to manage the store."}
          </p>

          <form onSubmit={handleAdminSignIn} className="w-full">
            <Input
              id="admin-email"
              label="Admin email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@fazliwatchhouse.com"
            />
            <Input
              id="admin-password"
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
            {loginError && (
              <p className="text-xs text-status-error-text mb-3">
                {loginError}
              </p>
            )}
            <div className="flex gap-3 flex-wrap">
              <Button
                type="submit"
                variant="lime"
                loading={loginMut.isPending}
                className="flex-1"
              >
                Sign in ↗
              </Button>
              <Link href={AppRoutes.Home}>
                <Button type="button" variant="outline">
                  Storefront
                </Button>
              </Link>
            </div>
          </form>
        </FlexColumn>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[232px_1fr] min-h-screen bg-surface-admin">
      <aside className="bg-forest text-[#c6cdba] p-4 md:py-5 md:px-3.5 md:sticky md:top-0 md:h-screen flex flex-col md:overflow-y-auto admin-sidebar-scroll">
        <Link
          href={AppRoutes.Home}
          className="flex items-center gap-2 text-sm font-extrabold text-white px-2 mb-4 md:mb-0 shrink-0"
        >
          <Img
            src="/assets/favicon.svg"
            alt=""
            className="w-8 h-8 rounded-lg"
          />
          <span>
            Fazli Watch House
            <small className="block text-[7px] tracking-[0.2em] font-normal">
              MAKE TIME. MAKE IT YOURS.
            </small>
          </span>
        </Link>

        <div className="hidden md:block font-mono text-[9px] tracking-[0.15em] px-3 pt-5 pb-2.5 text-[#869377] shrink-0">
          STORE CONTROL
        </div>

        <Suspense fallback={<AdminNavList />}>
          <ActiveAdminNavList />
        </Suspense>

        <Div className="hidden md:block mt-auto pt-5 border-t border-[#343d32] px-3 text-[10px] text-[#88967a] shrink-0">
          <Link
            href={AppRoutes.Home}
            className="block text-lime text-xs mb-2.5 hover:underline"
          >
            Visit storefront ↗
          </Link>
          <button
            type="button"
            onClick={() => logoutMut.mutate()}
            className="border-b border-current pb-0.5 text-xs hover:text-white cursor-pointer"
          >
            Sign out
          </button>
          <p className="mt-3 leading-relaxed">
            {authUser.firstName} {authUser.lastName}
            <br />
            {authUser.role.toUpperCase()} ACCESS
          </p>
        </Div>
      </aside>

      <main id="main" className="p-5 md:p-9 min-w-0">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
