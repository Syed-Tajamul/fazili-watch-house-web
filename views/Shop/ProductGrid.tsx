"use client";

import React from "react";
import Button from "@/components/buttons/Button";
import ProductCard from "@/components/cards/ProductCard";
import type { Watch } from "@/lib/store-data";

interface ProductGridProps {
  products: Watch[];
  isLoading: boolean;
  resetFilters: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  isLoading,
  resetFilters,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-[340px] rounded-[4px] bg-surface-photo animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold text-ink">
          No watches matched.
        </h2>
        <p className="text-sm text-olive my-4">
          Try clearing or adjusting your filters to see more watches.
        </p>
        <Button onClick={resetFilters}>Reset filters</Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
      {products.map((watch, idx) => (
        <ProductCard key={watch.uuid} product={watch} index={idx} />
      ))}
    </div>
  );
};

export default ProductGrid;
