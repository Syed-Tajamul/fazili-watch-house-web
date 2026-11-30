"use client";

import React from "react";
import Button from "@/components/buttons/Button";
import type { WatchBrand } from "@/lib/store-data";

interface ShopFiltersProps {
  mobileFiltersOpen: boolean;
  brands: WatchBrand[];
  selectedBrands: string[];
  toggleBrand: (brandName: string) => void;
  categoryChoices: string[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  offersOnly: boolean;
  setOffersOnly: (val: boolean) => void;
  inStockOnly: boolean;
  setInStockOnly: (val: boolean) => void;
  resetFilters: () => void;
}

export const ShopFilters: React.FC<ShopFiltersProps> = ({
  mobileFiltersOpen,
  brands,
  selectedBrands,
  toggleBrand,
  categoryChoices,
  selectedCategory,
  setSelectedCategory,
  offersOnly,
  setOffersOnly,
  inStockOnly,
  setInStockOnly,
  resetFilters,
}) => {
  return (
    <aside
      className={`${
        mobileFiltersOpen ? "block" : "hidden"
      } md:block border-t border-border-subtle`}
    >
      <div className="py-5 border-b border-border-subtle">
        <h3 className="text-xs font-bold mb-3 text-ink">Brand</h3>
        {brands.map((b) => (
          <label
            key={b.uuid}
            className="flex items-center gap-2 text-xs text-olive my-2 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={selectedBrands.includes(b.name)}
              onChange={() => toggleBrand(b.name)}
              className="accent-[#728a38]"
            />
            <span>{b.name}</span>
          </label>
        ))}
      </div>

      <div className="py-5 border-b border-border-subtle">
        <h3 className="text-xs font-bold mb-3 text-ink">Category</h3>
        {["all", ...categoryChoices].map((cat) => (
          <label
            key={cat}
            className="flex items-center gap-2 text-xs text-olive my-2 cursor-pointer"
          >
            <input
              type="radio"
              name="category"
              checked={selectedCategory === cat}
              onChange={() => setSelectedCategory(cat)}
              className="accent-[#728a38]"
            />
            <span>{cat === "all" ? "All categories" : cat}</span>
          </label>
        ))}
      </div>

      <div className="py-5 border-b border-border-subtle space-y-2.5">
        <label className="flex items-center gap-2 text-xs text-olive cursor-pointer">
          <input
            type="checkbox"
            checked={offersOnly}
            onChange={(e) => setOffersOnly(e.target.checked)}
            className="accent-[#728a38]"
          />
          <span>Good deals only</span>
        </label>
        <label className="flex items-center gap-2 text-xs text-olive cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#728a38]"
          />
          <span>In stock only</span>
        </label>
      </div>

      <div className="pt-4">
        <Button
          variant="outline"
          size="small"
          width="full"
          onClick={resetFilters}
        >
          Reset filters
        </Button>
      </div>
    </aside>
  );
};

export default ShopFilters;
