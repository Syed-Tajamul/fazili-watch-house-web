import type React from "react";
import Link from "next/link";

import { Img } from "@/components/general/BaseComponents";
import type { WatchBrand } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

const themeStyles: Record<WatchBrand["theme"], string> = {
  titan: "bg-brand-titan-bg text-brand-titan-text",
  fastrack: "bg-brand-fastrack-bg text-brand-fastrack-text",
  casio: "bg-brand-casio-bg text-brand-casio-text",
};

const wordStyles: Record<WatchBrand["theme"], string> = {
  titan: "font-serif font-normal tracking-[0.2em] text-[26px]",
  fastrack: "italic font-black tracking-[-0.06em] text-[26px]",
  casio: "font-bold tracking-[-0.015em] text-[25px]",
};

export interface BrandTileProps {
  brand: WatchBrand;
  watchImage?: string;
}

const BrandTile: React.FC<BrandTileProps> = ({ brand, watchImage }) => {
  return (
    <Link
      href={buildRoute(AppRoutes.Brand, { id: brand.uuid })}
      className={cn(
        "relative rounded-[4px] h-[220px] md:h-[260px] p-7 flex flex-col justify-between overflow-hidden group isolate",
        themeStyles[brand.theme]
      )}
    >
      <div className={cn("leading-none", wordStyles[brand.theme])}>
        {brand.name.toUpperCase()}
      </div>

      {watchImage && (
        <Img
          src={watchImage}
          alt={`${brand.name} timepiece`}
          className="absolute -right-2 top-8 w-[52%] h-[190px] object-contain mix-blend-multiply rotate-[15deg] -z-10 transition-transform duration-300 group-hover:rotate-[5deg] group-hover:scale-105"
        />
      )}

      <p className="text-xs max-w-[160px] leading-relaxed">
        {brand.description || `Explore ${brand.name} timepieces`}
      </p>

      <span
        aria-hidden="true"
        className="absolute right-5 bottom-5 w-8 h-8 rounded-full border border-current flex items-center justify-center text-base"
      >
        ↗
      </span>
    </Link>
  );
};

export default BrandTile;
