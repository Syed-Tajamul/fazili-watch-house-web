"use client";

import React from "react";
import type { Watch } from "@/lib/store-data";
import { formatMoney, STORE_CONFIG } from "@/lib/store-data";

interface ProductSpecsProps {
  product: Watch;
}

export const ProductSpecs: React.FC<ProductSpecsProps> = ({ product }) => {
  return (
    <div className="border-t border-border-subtle mt-6">
      <details open className="border-b border-border-subtle py-4">
        <summary className="text-xs font-semibold cursor-pointer">
          Watch specifications
        </summary>
        <dl className="grid grid-cols-2 gap-2 text-xs text-olive mt-3">
          <dt>Brand</dt>
          <dd className="text-ink">{product.brand}</dd>
          <dt>Display</dt>
          <dd className="text-ink">{product.category}</dd>
          <dt>Movement</dt>
          <dd className="text-ink">{product.movement}</dd>
          <dt>Strap</dt>
          <dd className="text-ink">{product.strap}</dd>
          <dt>Colour</dt>
          <dd className="text-ink">{product.color}</dd>
        </dl>
      </details>
      <details className="border-b border-border-subtle py-4">
        <summary className="text-xs font-semibold cursor-pointer">
          Shipping &amp; returns
        </summary>
        <p className="text-xs text-olive leading-relaxed mt-3">
          Free shipping above {formatMoney(STORE_CONFIG.shippingThreshold)},
          or {formatMoney(STORE_CONFIG.shippingFee)} standard shipping.
        </p>
      </details>
    </div>
  );
};

export default ProductSpecs;
