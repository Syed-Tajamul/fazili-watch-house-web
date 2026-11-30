"use client";

import React from "react";
import Link from "next/link";

import { Container, Div, Img } from "@/components/general/BaseComponents";
import { getBrandPreset } from "@/lib/brand-presets";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";

const Footer: React.FC = () => {
  const { brands, isBackendConnected } = useStore();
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

  return (
    <footer className="bg-forest text-[#c9cebf] pt-12 pb-6">
      <Container>
        <Div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 pb-10">
          <Div>
            <Link
              href={AppRoutes.Home}
              className="flex items-center gap-2.5 text-lg font-extrabold leading-tight tracking-[-0.04em] text-[#f6f8f0]"
            >
              <Img
                src="/assets/favicon.svg"
                alt=""
                className="w-[39px] h-[39px] rounded-lg"
              />
              <span>
                Fazli Watch House
                <small className="block text-[9px] tracking-[0.27em] font-medium mt-1">
                  MAKE TIME. MAKE IT YOURS.
                </small>
              </span>
            </Link>
            <p className="text-xs max-w-[260px] mt-5 leading-[1.8]">
              For first jobs. Last-minute plans.
              <br />
              Big days. And beautifully ordinary ones.
              <br />
              Find your kind of time.
            </p>
          </Div>

          <Div>
            <h3 className="text-[10px] text-white tracking-[0.08em] uppercase mb-4 font-bold">
              Find your watch
            </h3>
            <Link
              href={AppRoutes.Shop}
              className="block text-[11px] font-medium text-white hover:underline mb-3"
            >
              Explore all watches ↗
            </Link>
            <nav
              aria-label="Watch brands"
              className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px]"
            >
              {activeBrands.map((b) => (
                <Link
                  key={b.uuid}
                  href={buildRoute(AppRoutes.Brand, { id: b.uuid })}
                  className="hover:text-white truncate"
                >
                  {b.name}
                </Link>
              ))}
            </nav>
          </Div>

          <Div>
            <h3 className="text-[10px] text-white tracking-[0.08em] uppercase mb-4 font-bold">
              Here to help
            </h3>
            <div className="flex flex-col gap-2.5 text-[11px]">
              <Link href={AppRoutes.Compare} className="hover:text-white">
                Compare watches
              </Link>
              <Link href={AppRoutes.Help} className="hover:text-white">
                Shopping &amp; delivery
              </Link>
              <Link href={AppRoutes.Track} className="hover:text-white">
                Track order
              </Link>
              <Link href={AppRoutes.Returns} className="hover:text-white">
                Returns &amp; care
              </Link>
              <Link href={AppRoutes.Contact} className="hover:text-white">
                Contact the store
              </Link>
            </div>
          </Div>

          <Div>
            <h3 className="text-[10px] text-white tracking-[0.08em] uppercase mb-4 font-bold">
              Our little world
            </h3>
            <div className="flex flex-col gap-2.5 text-[11px]">
              <Link href={AppRoutes.About} className="hover:text-white">
                Our story
              </Link>
              <Link href={AppRoutes.Privacy} className="hover:text-white">
                Privacy
              </Link>
              <Link href={AppRoutes.Account} className="hover:text-white">
                Account &amp; addresses ↗
              </Link>
              <Link href={AppRoutes.AdminOverview} className="hover:text-white">
                Admin &amp; staff ↗
              </Link>
            </div>
          </Div>
        </Div>

        <Div className="border-t border-forest-border pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[10px]">
          <span>© 2026 Fazli Watch House · All in good time.</span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isBackendConnected ? "bg-lime" : "bg-status-warning-text"
              }`}
            />
            {isBackendConnected
              ? "Storefront online"
              : "Connecting to store"}
          </span>
          <div className="flex gap-3 text-[#aeb8a1] font-bold">
            <span>UPI</span>
            <span>VISA</span>
            <span>Mastercard</span>
            <span>RuPay</span>
          </div>
        </Div>
      </Container>
    </footer>
  );
};

export default Footer;
