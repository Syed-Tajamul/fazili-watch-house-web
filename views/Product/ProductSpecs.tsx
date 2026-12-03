"use client";

import React from "react";
import Link from "next/link";
import type { Watch } from "@/lib/store-data";
import { formatMoney, STORE_CONFIG } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";

interface ProductSpecsProps {
  product: Watch;
  brandHref?: string;
}

export const ProductSpecs: React.FC<ProductSpecsProps> = ({
  product,
  brandHref = AppRoutes.Shop,
}) => {
  const rows = [
    { label: "Model", value: product.model },
    { label: "Display", value: product.category },
    { label: "Colour", value: product.color },
    { label: "Movement", value: product.movement },
    { label: "Strap material", value: product.strap },
  ];

  return (
    <div className="mt-8">
      <dl className="divide-y divide-border-cream border-b border-border-cream">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-2 py-3 text-xs items-center"
          >
            <dt className="text-olive">{row.label}</dt>
            <dd className="text-ink font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <Link
          href={brandHref}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink border-b border-ink pb-1 hover:opacity-75 transition-opacity"
        >
          View brand details ↗
        </Link>
      </div>

      <p className="text-xs text-olive mt-5">
        Free insured shipping above {formatMoney(STORE_CONFIG.shippingThreshold)} ·
        Authentic brand watch.
      </p>
    </div>
  );
};

export default ProductSpecs;
