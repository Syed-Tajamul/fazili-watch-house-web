"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";

import { Container, Div, Flex, Img } from "@/components/general/BaseComponents";
import { getBrandPreset } from "@/lib/brand-presets";
import { STORE_CONFIG } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

const DesktopNavLinks: React.FC<{ activePath?: string }> = ({
  activePath = "",
}) => {
  const { brands } = useStore();
  const [moreOpen, setMoreOpen] = React.useState(false);
  const moreRef = React.useRef<HTMLDivElement>(null);

  const activeBrands = React.useMemo(
    () =>
      brands
        .filter((b) => b.isActive)
        .sort((a, b) => {
          const orderA = getBrandPreset(a.name)?.order ?? 100;
          const orderB = getBrandPreset(b.name)?.order ?? 100;
          if (orderA !== orderB) return orderA - orderB;
          return a.name.localeCompare(b.name);
        }),
    [brands]
  );

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const primaryBrands = activeBrands.slice(0, 3);
  const extraBrands = activeBrands.slice(3);

  return (
    <nav
      aria-label="Main navigation"
      className="hidden lg:flex items-center gap-6 text-xs font-semibold text-ink"
    >
      <Link
        href={AppRoutes.Shop}
        className={cn(
          "py-2.5 relative whitespace-nowrap",
          activePath === AppRoutes.Shop &&
            "after:content-[''] after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[2px] after:bg-ink"
        )}
      >
        All watches
      </Link>
      {primaryBrands.map((b) => {
        const href = buildRoute(AppRoutes.Brand, { id: b.uuid });
        return (
          <Link
            key={b.uuid}
            href={href}
            className={cn(
              "py-2.5 relative whitespace-nowrap",
              activePath === href &&
                "after:content-[''] after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[2px] after:bg-ink"
            )}
          >
            {b.name}
          </Link>
        );
      })}
      {extraBrands.length > 0 && (
        <div ref={moreRef} className="relative">
          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            className="py-2.5 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap hover:opacity-75"
          >
            <span>More brands</span>
            <span className="text-[10px]">{moreOpen ? "↑" : "↓"}</span>
          </button>
          {moreOpen && (
            <div className="absolute right-0 top-full mt-1 min-w-[190px] max-h-[65vh] overflow-y-auto bg-cream border border-border-cream shadow-lg rounded-[4px] p-3 grid gap-2.5 z-40">
              {extraBrands.map((b) => {
                const href = buildRoute(AppRoutes.Brand, { id: b.uuid });
                return (
                  <Link
                    key={b.uuid}
                    href={href}
                    onClick={() => setMoreOpen(false)}
                    className={cn(
                      "text-xs font-medium py-0.5 hover:underline",
                      activePath === href && "font-bold underline"
                    )}
                  >
                    {b.name}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
      <Link href={AppRoutes.ShopOffers} className="py-2.5 whitespace-nowrap">
        The good deals <span className="text-olive-bright">↗</span>
      </Link>
    </nav>
  );
};

const ActiveDesktopNavLinks: React.FC = () => {
  const pathname = usePathname();
  return <DesktopNavLinks activePath={pathname} />;
};

const Topbar: React.FC = () => {
  const {
    brands,
    wishlist,
    cartCount,
    setCartOpen,
    setSearchOpen,
  } = useStore();
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <>
      <div className="bg-lime text-ink text-center text-[11px] tracking-[0.05em] py-2 px-4">
        {STORE_CONFIG.announcement}
        <span className="hidden sm:inline ml-5">YOUR KIND OF TIME ↗</span>
      </div>

      <header className="bg-cream border-b border-border-cream sticky top-0 z-30">
        <Container className="h-[72px] md:h-[86px] flex items-center justify-between gap-4 md:gap-6">
          <Flex className="gap-3 sm:gap-4 shrink-0">
            <Link
              href={AppRoutes.Home}
              className="flex items-center gap-2.5 text-base md:text-lg font-extrabold leading-tight tracking-[-0.04em] text-ink shrink-0"
            >
              <Img
                src="/assets/favicon.svg"
                alt=""
                className="w-8 h-8 md:w-[39px] md:h-[39px] rounded-lg"
              />
              <span>
                Fazli Watch House
                <small className="hidden sm:block text-[8px] md:text-[9px] tracking-[0.25em] font-medium mt-1 whitespace-nowrap">
                  MAKE TIME. MAKE IT YOURS.
                </small>
              </span>
            </Link>
          </Flex>

          <Suspense fallback={<DesktopNavLinks />}>
            <ActiveDesktopNavLinks />
          </Suspense>

          <Flex className="gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Search watches"
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 inline-flex items-center justify-center text-ink hover:opacity-70 cursor-pointer"
            >
              <Icon icon="lucide:search" width={20} height={20} />
            </button>

            <Link
              href={AppRoutes.Wishlist}
              aria-label="Saved watches"
              className="hidden sm:inline-flex w-9 h-9 items-center justify-center relative text-ink hover:opacity-70"
            >
              <Icon icon="lucide:heart" width={20} height={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-0 -right-0.5 rounded-full bg-lime text-ink text-[9px] font-bold min-w-4 h-4 leading-4 text-center px-1">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href={AppRoutes.Account}
              aria-label="Your account"
              className="w-9 h-9 inline-flex items-center justify-center text-ink hover:opacity-70"
            >
              <Icon icon="lucide:users" width={20} height={20} />
            </Link>

            <button
              type="button"
              aria-label={`Shopping bag, ${cartCount} watches`}
              onClick={() => setCartOpen(true)}
              className="w-9 h-9 inline-flex items-center justify-center relative text-ink hover:opacity-70 cursor-pointer"
            >
              <Icon icon="lucide:shopping-bag" width={20} height={20} />
              <span className="absolute top-0 -right-0.5 rounded-full bg-lime text-ink text-[9px] font-bold min-w-4 h-4 leading-4 text-center px-1">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 inline-flex items-center justify-center text-ink cursor-pointer"
            >
              <Icon
                icon={menuOpen ? "lucide:x" : "lucide:menu"}
                width={21}
                height={21}
              />
            </button>
          </Flex>
        </Container>
      </header>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-cream z-35 flex flex-col p-7 gap-5 text-2xl font-semibold text-ink overflow-y-auto"
        >
          <Link href={AppRoutes.Shop} onClick={() => setMenuOpen(false)}>
            All watches ↗
          </Link>
          {brands
            .filter((b) => b.isActive)
            .map((b) => (
              <Link
                key={b.uuid}
                href={buildRoute(AppRoutes.Brand, { id: b.uuid })}
                onClick={() => setMenuOpen(false)}
              >
                {b.name}
              </Link>
            ))}
          <Div className="border-t border-border-cream pt-4 flex flex-col gap-4 text-lg">
            <Link href={AppRoutes.Compare} onClick={() => setMenuOpen(false)}>
              Compare watches
            </Link>
            <Link href={AppRoutes.Wishlist} onClick={() => setMenuOpen(false)}>
              Saved watches
            </Link>
            <Link href={AppRoutes.Account} onClick={() => setMenuOpen(false)}>
              Your account
            </Link>
            <Link
              href={AppRoutes.AdminOverview}
              onClick={() => setMenuOpen(false)}
            >
              Store admin
            </Link>
          </Div>
        </nav>
      )}
    </>
  );
};

export default Topbar;
