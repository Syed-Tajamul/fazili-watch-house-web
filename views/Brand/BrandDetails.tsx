"use client";

import React from "react";
import Link from "next/link";

import { BrandQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import { Container } from "@/components/general/BaseComponents";
import {
  getBrandPreset,
  resolveDynamicBrandStyleMap,
  resolveFallbackDynamicBrandStyle,
} from "@/lib/brand-presets";
import { mapBackendBrand } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";
import StorePerks from "@/views/Home/StorePerks";

import BrandHero from "./BrandHero";
import BrandProducts from "./BrandProducts";
import BrandStory from "./BrandStory";

export interface BrandDetailsProps {
  brandUuid: string;
}

export const BrandDetails: React.FC<BrandDetailsProps> = ({ brandUuid }) => {
  const { products, brands } = useStore();
  const { data: brandRes, isLoading, isError } = BrandQuery.useQueryGetBrand(brandUuid);

  const rawBrand = brandRes?.data?.brand;
  const brand = React.useMemo(() => {
    if (rawBrand) {
      return mapBackendBrand(rawBrand);
    }
    return brands.find((b) => b.uuid === brandUuid || b.id === brandUuid);
  }, [rawBrand, brands, brandUuid]);

  const dynamicStyleMap = React.useMemo(
    () => resolveDynamicBrandStyleMap(brands),
    [brands]
  );

  if (isLoading && !brand) {
    return (
      <Container className="py-16">
        <div className="h-[420px] rounded-[4px] bg-surface-photo animate-pulse" />
      </Container>
    );
  }

  if (isError || !brand) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-3xl font-bold text-ink">Brand not found.</h1>
        <p className="text-xs text-olive my-4">
          We couldn&apos;t find the brand you&apos;re looking for.
        </p>
        <Link href={AppRoutes.Shop}>
          <Button>Explore all watches ↗</Button>
        </Link>
      </Container>
    );
  }

  const brandProducts = products.filter(
    (p) => p.brandId === brand.backendId || p.brand === brand.name
  );
  const preset = getBrandPreset(brand.name);
  const dynamicStyle = !preset
    ? dynamicStyleMap.get(brand.uuid) ?? resolveFallbackDynamicBrandStyle(brand)
    : undefined;
  const activeTheme = preset?.theme ?? dynamicStyle?.world ?? brand.theme;
  const activeBrandsCount = brands.filter((b) => b.isActive).length;

  const pageCssVars = preset
    ? ({ "--brand-accent": preset.accent } as React.CSSProperties)
    : dynamicStyle
      ? ({
          "--brand-accent": dynamicStyle.accent,
          "--brand-hero-bg": dynamicStyle.heroBg,
          "--brand-hero-ink": dynamicStyle.heroInk,
          "--brand-hero-muted": dynamicStyle.heroMuted,
          "--brand-frame-color": dynamicStyle.frameColor,
          "--brand-shadow-color": dynamicStyle.shadowColor,
          "--brand-screen-bg": dynamicStyle.screenBg,
        } as React.CSSProperties)
      : undefined;

  return (
    <div className={`brand-page theme-${activeTheme}`} style={pageCssVars}>
      <BrandHero
        brand={brand}
        preset={preset}
        dynamicStyle={dynamicStyle}
        products={brandProducts}
      />
      <BrandStory brand={brand} theme={activeTheme} />
      <BrandProducts
        brand={brand}
        products={brandProducts}
        collectionHeading={preset?.collectionHeading}
      />
      <StorePerks activeBrandsCount={activeBrandsCount} />
    </div>
  );
};

export default BrandDetails;
