"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { AppRoutes } from "@/routes/routes";

export const AuthTrustFooter: React.FC = () => {
  return (
    <div className="w-full mt-auto pt-8">
      {/* Trust Badges */}
      <div className="flex items-center justify-center gap-6 sm:gap-8 text-[11px] text-[#6b7280] font-medium flex-wrap pb-6 border-b border-[#e5e7eb]/80">
        <span className="inline-flex items-center gap-1.5">
          <Icon icon="lucide:shield-check" width={15} height={15} className="text-[#4b5563]" />
          256-bit encrypted
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon icon="lucide:truck" width={15} height={15} className="text-[#4b5563]" />
          Insured delivery
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon icon="lucide:rotate-ccw" width={15} height={15} className="text-[#4b5563]" />
          7-day returns
        </span>
      </div>

      {/* Copyright & Legal */}
      <div className="flex items-center justify-between text-[11px] text-[#9ca3af] pt-4 flex-wrap gap-3">
        <span>© 2026 Fazli Watch House</span>
        <div className="flex items-center gap-4">
          <Link href={AppRoutes.Privacy} className="hover:text-[#374151] transition-colors">
            Privacy
          </Link>
          <Link href={AppRoutes.Returns} className="hover:text-[#374151] transition-colors">
            Terms
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthTrustFooter;
