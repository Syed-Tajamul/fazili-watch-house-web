"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import SearchInput from "@/components/Inputs/SearchInput";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";

import ShopFilters from "./ShopFilters";
import ProductGrid from "./ProductGrid";

export const Shop: React.FC = () => {
  const searchParams = useSearchParams();
  const initialOffers = searchParams.get("offers") === "1";
  const initialBrand = searchParams.get("brand");

  const {
    products,
    brands,
    categories,
    isLoadingProducts,
    isBackendError,
    refetchCatalog,
  } = useStore();
  const [search, setSearch] = React.useState("");
  const [selectedBrands, setSelectedBrands] = React.useState<string[]>(() =>
    initialBrand ? [initialBrand] : []
  );
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  const [offersOnly, setOffersOnly] = React.useState<boolean>(initialOffers);
  const [inStockOnly, setInStockOnly] = React.useState<boolean>(false);
  const [sortBy, setSortBy] = React.useState<string>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  const toggleBrand = (brandName: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedBrands([]);
    setSelectedCategory("all");
    setOffersOnly(false);
    setInStockOnly(false);
    setSortBy("featured");
  };

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (q && !`${p.name} ${p.brand} ${p.model}`.toLowerCase().includes(q)) {
        return false;
      }
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (
        selectedCategory !== "all" &&
        p.categoryName !== selectedCategory &&
        p.category !== selectedCategory
      ) {
        return false;
      }
      if (offersOnly && !(p.mrp > p.price)) {
        return false;
      }
      if (inStockOnly && p.stock < 1) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [
    products,
    search,
    selectedBrands,
    selectedCategory,
    offersOnly,
    inStockOnly,
    sortBy,
  ]);

  const categoryChoices = React.useMemo(() => {
    if (categories.length > 0) {
      return categories.filter((c) => c.isActive).map((c) => c.name);
    }
    return Array.from(new Set(products.map((p) => p.category)));
  }, [categories, products]);

  return (
    <Container className="pb-16">
      <div className="flex gap-2.5 text-[11px] text-olive py-6">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span>All watches</span>
      </div>

      <Div className="pb-8">
        <Eyebrow>THE FULL COLLECTION</Eyebrow>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-ink">
          {offersOnly ? "The good deals." : "Find your kind of time."}
        </h1>
        <p className="text-sm text-olive mt-3 max-w-xl">
          Explore our curated watches — filter by brand, category, or offers.
        </p>
      </Div>

      {isBackendError && (
        <div className="bg-status-warning-bg border border-border-cream rounded-[4px] p-4 mb-6 flex items-center justify-between gap-4 flex-wrap">
          <span className="text-xs text-status-warning-text">
            Unable to load watches right now. Please try again shortly.
          </span>
          <Button size="small" variant="outline" onClick={refetchCatalog}>
            Retry
          </Button>
        </div>
      )}

      <Flex className="justify-between gap-4 mb-6 flex-wrap">
        <Flex className="gap-3 flex-wrap w-full sm:w-auto">
          <SearchInput onSearch={setSearch} />
          <Button
            variant="outline"
            size="small"
            className="md:hidden"
            onClick={() => setMobileFiltersOpen((v) => !v)}
          >
            {mobileFiltersOpen ? "Hide filters" : "Filters"}
          </Button>
        </Flex>

        <Flex className="gap-3 ml-auto">
          <span className="text-[11px] text-olive">
            {filtered.length} watches
          </span>
          <select
            aria-label="Sort watches"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 bg-transparent border border-border-subtle rounded-[3px] text-[11px] text-ink"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </Flex>
      </Flex>

      <div className="grid grid-cols-1 md:grid-cols-[195px_1fr] gap-8">
        <ShopFilters
          mobileFiltersOpen={mobileFiltersOpen}
          brands={brands}
          selectedBrands={selectedBrands}
          toggleBrand={toggleBrand}
          categoryChoices={categoryChoices}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          offersOnly={offersOnly}
          setOffersOnly={setOffersOnly}
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          resetFilters={resetFilters}
        />

        <ProductGrid
          products={filtered}
          isLoading={isLoadingProducts}
          resetFilters={resetFilters}
        />
      </div>
    </Container>
  );
};

export default Shop;
