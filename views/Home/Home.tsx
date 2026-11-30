"use client";

import React from "react";

import Button from "@/components/buttons/Button";
import { Container, Div } from "@/components/general/BaseComponents";
import { useStore } from "@/providers/StoreProvider";

import BrandDeck from "./BrandDeck";
import HeroBanner from "./HeroBanner";
import FeaturedWatches from "./FeaturedWatches";
import StorePerks from "./StorePerks";

export const Home: React.FC = () => {
  const {
    products,
    brands,
    isLoadingProducts,
    isLoadingBrands,
    isBackendError,
    refetchCatalog,
    setFinderOpen,
  } = useStore();

  const activeBrands = brands.filter((b) => b.isActive);

  const tickerWords = [
    "Find your kind of time",
    ...(activeBrands.length
      ? activeBrands.map((b) => b.name)
      : ["Fazli Watch House"]),
    "Make every second yours",
  ];

  return (
    <>
      <HeroBanner
        watches={products}
        isLoadingProducts={isLoadingProducts}
        tickerWords={tickerWords}
      />

      {isBackendError && (
        <Container className="pt-8">
          <div className="bg-status-warning-bg border border-border-cream rounded-[4px] p-4 flex items-center justify-between gap-4 flex-wrap">
            <Div className="text-xs text-status-warning-text">
              We are having trouble loading the latest brands and watches right
              now. Please try again in a moment.
            </Div>
            <Button size="small" variant="outline" onClick={refetchCatalog}>
              Retry connection
            </Button>
          </div>
        </Container>
      )}

      {/* Brands Deck */}
      <BrandDeck
        brands={activeBrands}
        products={products}
        isLoading={isLoadingBrands}
      />

      <FeaturedWatches
        products={products}
        activeBrands={activeBrands}
        isLoadingProducts={isLoadingProducts}
        setFinderOpen={setFinderOpen}
      />

      <StorePerks activeBrandsCount={activeBrands.length} />
    </>
  );
};

export default Home;
