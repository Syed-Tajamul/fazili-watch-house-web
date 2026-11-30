"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import ProductCard from "@/components/cards/ProductCard";
import { Container, Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import { getBrandPreset } from "@/lib/brand-presets";
import type { Watch, WatchBrand } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";
import { cn } from "@/utils/helper";

interface FeaturedWatchesProps {
  products: Watch[];
  activeBrands: WatchBrand[];
  isLoadingProducts: boolean;
  setFinderOpen: (open: boolean) => void;
}

export const FeaturedWatches: React.FC<FeaturedWatchesProps> = ({
  products,
  activeBrands,
  isLoadingProducts,
  setFinderOpen,
}) => {
  const [bestTab, setBestTab] = React.useState<string>("All watches");
  const stripRef = React.useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const orderedBrands = React.useMemo(
    () =>
      [...activeBrands].sort((a, b) => {
        const orderA = getBrandPreset(a.name)?.order ?? 100;
        const orderB = getBrandPreset(b.name)?.order ?? 100;
        if (orderA !== orderB) return orderA - orderB;
        return a.name.localeCompare(b.name);
      }),
    [activeBrands]
  );

  const syncStripArrows = React.useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    setCanScrollPrev(strip.scrollLeft > 1);
    setCanScrollNext(strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 1);
  }, []);

  React.useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const observer = new ResizeObserver(syncStripArrows);
    observer.observe(strip);
    syncStripArrows();
    return () => observer.disconnect();
  }, [orderedBrands.length, syncStripArrows]);

  const scrollTabs = (direction: -1 | 1) => {
    const strip = stripRef.current;
    if (!strip) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollBy({
      left: direction * Math.max(140, strip.clientWidth * 0.75),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const displayedWatches = React.useMemo(() => {
    if (bestTab === "All watches") {
      return products.slice(0, 8);
    }
    return products.filter((p) => p.brand === bestTab).slice(0, 4);
  }, [bestTab, products]);

  return (
    <Container className="pb-16">
      <Flex className="items-end justify-between gap-4 mb-7 flex-wrap">
        <Div>
          <Eyebrow>THE FAZLI EDIT</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.04em] text-ink">
            Worth making time for.
          </h2>
        </Div>
        <Link
          href={AppRoutes.Shop}
          className="text-xs font-medium border-b border-ink pb-1 inline-flex items-center gap-3 hover:opacity-75"
        >
          Shop the collection <span>↗</span>
        </Link>
      </Flex>

      <div className="mb-7">
        <div
          className="flex items-center gap-2 w-full min-w-0"
          role="group"
          aria-label="Filter favourite watches"
        >
          <button
            type="button"
            onClick={() => setBestTab("All watches")}
            aria-pressed={bestTab === "All watches"}
            className={cn(
              "shrink-0 whitespace-nowrap min-h-[40px] px-4 py-2 rounded-full border text-[11px] font-medium cursor-pointer transition-colors",
              bestTab === "All watches"
                ? "bg-ink text-white border-ink"
                : "bg-transparent text-ink border-border-subtle hover:border-ink"
            )}
          >
            All watches
          </button>

          <button
            type="button"
            onClick={() => scrollTabs(-1)}
            disabled={!canScrollPrev}
            aria-label="Previous brand filters"
            className="shrink-0 w-9 h-9 rounded-full border border-ink/25 flex items-center justify-center text-sm text-ink hover:bg-white/60 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ←
          </button>

          <div
            ref={stripRef}
            onScroll={syncStripArrows}
            role="group"
            aria-label="Filter by brand"
            className="no-scrollbar flex flex-1 min-w-0 items-center gap-2 overflow-x-auto overscroll-x-contain py-1"
          >
            {orderedBrands.map((b) => (
              <button
                key={b.uuid}
                type="button"
                onClick={() => setBestTab(b.name)}
                aria-pressed={bestTab === b.name}
                className={cn(
                  "shrink-0 whitespace-nowrap min-h-[40px] px-4 py-2 rounded-full border text-[11px] font-medium cursor-pointer transition-colors",
                  bestTab === b.name
                    ? "bg-ink text-white border-ink"
                    : "bg-transparent text-ink border-border-subtle hover:border-ink"
                )}
              >
                {b.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTabs(1)}
            disabled={!canScrollNext}
            aria-label="Next brand filters"
            className="shrink-0 w-9 h-9 rounded-full border border-ink/25 flex items-center justify-center text-sm text-ink hover:bg-white/60 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          >
            →
          </button>
        </div>

        <span className="block text-xs text-olive mt-2.5">
          {products.length} watches available
        </span>
      </div>

      {isLoadingProducts ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-[340px] rounded-[4px] bg-surface-photo animate-pulse"
            />
          ))}
        </div>
      ) : displayedWatches.length === 0 ? (
        <p className="text-xs text-olive py-8">
          No watches found for this selection.
        </p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {displayedWatches.map((watch, idx) => (
            <ProductCard key={watch.uuid} product={watch} index={idx} />
          ))}
        </div>
      )}

      {/* Watch Finder Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 bg-surface-warm border border-border-cream rounded-[4px] overflow-hidden mt-14">
        <Div className="p-8 md:p-12 flex flex-col justify-center items-start">
          <Eyebrow>A WATCH THAT GETS YOU</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            Your wrist.
            <br />
            Your rules.
          </h2>
          <p className="text-sm text-olive my-5 max-w-[320px]">
            Classic or bold? Analog or digital? Filter the collection by style
            and budget.
          </p>
          <Button onClick={() => setFinderOpen(true)}>Find my watch ↗</Button>
        </Div>

        <div className="bg-lime min-h-[240px] flex items-center justify-center relative p-8">
          <span className="absolute top-6 left-6 font-mono text-[10px] tracking-[0.12em]">
            [ PERSONALITY: YOU ]
          </span>
          <div className="w-[120px] h-[170px] relative -rotate-12">
            <div className="absolute left-10 top-0 w-10 h-full bg-[#252d20] border-x-8 border-[#465637]" />
            <div className="absolute top-10 left-2 w-[104px] h-[94px] border-[12px] border-[#252d20] bg-[#cce8a7] flex items-center justify-center font-mono text-xl text-ink">
              10:10
            </div>
          </div>
          <span className="absolute bottom-6 right-6 font-mono text-[10px] tracking-[0.12em]">
            PRESS START ↗
          </span>
        </div>
      </div>
    </Container>
  );
};

export default FeaturedWatches;
