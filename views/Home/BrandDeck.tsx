"use client";

import React from "react";
import Link from "next/link";

import { Container, Div, Eyebrow, Img } from "@/components/general/BaseComponents";
import {
  getBrandPreset,
  resolveDynamicBrandStyleMap,
  sortBrandsByEditorialOrder,
} from "@/lib/brand-presets";
import type { Watch, WatchBrand } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

interface BrandDeckProps {
  brands: WatchBrand[];
  products: Watch[];
  isLoading: boolean;
}

export const BrandDeck: React.FC<BrandDeckProps> = ({
  brands,
  products,
  isLoading,
}) => {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const orderedBrands = React.useMemo(
    () => sortBrandsByEditorialOrder(brands),
    [brands]
  );

  const dynamicStyleMap = React.useMemo(
    () => resolveDynamicBrandStyleMap(orderedBrands),
    [orderedBrands]
  );

  const syncActiveSlide = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(
      track.querySelectorAll<HTMLElement>("[data-brand-slide]")
    );
    if (!slides.length) return;

    let bestIndex = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    slides.forEach((slide, i) => {
      const dist = Math.abs(slide.offsetLeft - track.scrollLeft);
      if (dist < bestDistance) {
        bestDistance = dist;
        bestIndex = i;
      }
    });
    setActiveIndex(bestIndex);
  }, []);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(syncActiveSlide);
    observer.observe(track);
    syncActiveSlide();
    return () => observer.disconnect();
  }, [orderedBrands.length, syncActiveSlide]);

  const scrollToSlide = (targetIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(
      track.querySelectorAll<HTMLElement>("[data-brand-slide]")
    );
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
    const slide = slides[clamped];
    if (!slide) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: slide.offsetLeft,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveIndex(clamped);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  return (
    <Container className="py-12 md:py-16">
      <Div className="mb-7">
        <Eyebrow>A WORLD OF CHARACTER</Eyebrow>
        <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-[-0.04em] text-ink leading-[1.06]">
          Find your favourite brand.
        </h2>
      </Div>

      {isLoading ? (
        <div className="flex gap-5 overflow-hidden">
          <div className="flex-[0_0_88%] sm:flex-[0_0_78%] xl:flex-[0_0_67%] h-[340px] md:h-[370px] rounded-[10px] bg-surface-photo animate-pulse" />
          <div className="flex-[0_0_88%] sm:flex-[0_0_78%] xl:flex-[0_0_67%] h-[340px] md:h-[370px] rounded-[10px] bg-surface-warm animate-pulse" />
        </div>
      ) : orderedBrands.length === 0 ? (
        <div className="rounded-[10px] bg-surface-photo p-8 text-xs text-olive">
          No brands available at the moment.
        </div>
      ) : (
        <div>
          <div
            ref={trackRef}
            onScroll={syncActiveSlide}
            onKeyDown={handleKeyDown}
            role="region"
            aria-roledescription="carousel"
            aria-label="Favourite brands"
            tabIndex={0}
            className="no-scrollbar relative flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory overscroll-x-contain rounded-[10px] pb-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            {orderedBrands.map((brand, idx) => {
              const preset = getBrandPreset(brand.name);
              const dynamicStyle = !preset
                ? dynamicStyleMap.get(brand.uuid)
                : undefined;
              const brandWatches = products.filter(
                (p) => p.brandId === brand.backendId || p.brand === brand.name
              );
              const photo = brand.imageUrl || brandWatches[0]?.image;
              const logoSrc = brand.logoUrl || undefined;
              const isCurrent = idx === activeIndex;
              const headline =
                preset?.tagline || brand.description || brand.name;

              return (
                <Link
                  key={brand.uuid}
                  href={buildRoute(AppRoutes.Brand, { id: brand.uuid })}
                  data-brand-slide={idx}
                  aria-label={`Explore ${brand.name}`}
                  className={cn(
                    "group relative isolate grid flex-[0_0_90%] sm:flex-[0_0_78%] xl:flex-[0_0_67%] snap-start overflow-hidden rounded-[10px] border transition-shadow duration-300",
                    "grid-cols-1 grid-rows-[52%_48%] h-[420px] sm:h-[340px] xl:h-[370px] sm:grid-cols-[42%_58%] sm:grid-rows-1",
                    preset?.deckCardClassName ||
                      "bg-[#ece5d9] text-[#292b23] border-[#d9dacd]",
                    isCurrent && "shadow-[0_5px_0_rgba(214,219,199,0.2)]"
                  )}
                  style={dynamicStyle?.deckCardStyle}
                >
                  {/* Left Editorial Copy Panel */}
                  <div className="relative z-10 flex min-w-0 flex-col items-start p-6 sm:p-7 xl:p-9">
                    <div
                      className={cn(
                        "mb-4 sm:mb-6 flex h-[42px] min-h-[42px] max-w-full items-center rounded-[3px]",
                        preset?.deckLogoClassName ||
                          "bg-[#252a23] px-4 py-2 text-white"
                      )}
                      style={dynamicStyle?.deckLogoStyle}
                    >
                      {logoSrc ? (
                        <Img
                          src={logoSrc}
                          alt={`${brand.name} logo`}
                          className="block max-h-[26px] w-full max-w-full object-contain"
                        />
                      ) : (
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] whitespace-nowrap">
                          {brand.name}
                        </span>
                      )}
                    </div>

                    <span
                      className="mb-2.5 text-[9px] uppercase tracking-[0.12em] opacity-65"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {String(idx + 1).padStart(2, "0")} / THE FAZLI BRAND EDIT
                    </span>

                    <h3
                      className={cn(
                        "max-w-[250px]",
                        preset?.deckHeadingClassName ||
                          dynamicStyle?.deckHeadingClassName ||
                          "text-[26px] md:text-[32px] leading-[1.08] tracking-[-0.025em] font-normal"
                      )}
                      style={
                        preset?.deckHeadingStyle ||
                        dynamicStyle?.deckHeadingStyle || {
                          fontFamily: "'Fraunces', Georgia, serif",
                        }
                      }
                    >
                      {headline}
                    </h3>

                    <p className="mt-2.5 text-[11px] leading-relaxed opacity-70">
                      {brandWatches.length > 0
                        ? `${brandWatches.length} ${brandWatches.length === 1 ? "watch" : "watches"}. Your next everyday icon.`
                        : "A fresh brand edit, ready to explore."}
                    </p>

                    <span
                      className={cn(
                        "mt-auto flex w-full items-center justify-between border-t pt-3.5 text-[11px] font-semibold",
                        preset?.deckDividerClassName || "border-[#bbb3a0]/40"
                      )}
                      style={dynamicStyle?.deckDividerStyle}
                    >
                      <span>Discover {brand.name}</span>
                      <span
                        aria-hidden="true"
                        className="text-lg leading-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </span>
                  </div>

                  {/* Right Photography Panel */}
                  <div className="relative z-0 min-w-0 overflow-hidden bg-[#1d211d]">
                    {photo ? (
                      <Img
                        src={photo}
                        alt={`${brand.name} watch editorial`}
                        className={cn(
                          "block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105",
                          preset?.deckImageClassName
                        )}
                        style={
                          preset?.deckImageFocus
                            ? { objectPosition: preset.deckImageFocus }
                            : undefined
                        }
                      />
                    ) : (
                      <div
                        className="flex h-full items-center justify-center bg-[#e4e5da] p-6 text-center text-lg text-[#66755c]"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        YOUR NEXT
                        <br />
                        EVERYDAY ICON.
                      </div>
                    )}

                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 68%, rgba(7, 17, 13, 0.35))",
                      }}
                    />

                    <span
                      className="absolute bottom-3 left-3 z-10 max-w-[calc(100%-24px)] bg-[#1c241c]/80 px-2.5 py-2 text-[8px] uppercase tracking-[0.1em] text-white backdrop-blur-[4px]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {brand.name.toUpperCase()} / GOOD TIMES AHEAD
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Deck Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-[11px] text-[#737c66]">
              <span className="block">A brand for every kind of you.</span>
              <span
                className="mt-0.5 block text-[9px] opacity-75"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Swipe to explore →
              </span>
            </div>

            <div
              className="order-3 flex w-full flex-wrap items-center justify-center gap-1 sm:order-2 sm:w-auto"
              aria-label="Choose a brand"
            >
              {orderedBrands.map((brand, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={brand.uuid}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Show ${brand.name}`}
                    aria-pressed={isActive}
                    className="flex h-7 w-6 cursor-pointer items-center justify-center"
                  >
                    <span
                      className={cn(
                        "block h-2 w-2 rounded-full transition-all duration-200",
                        isActive
                          ? "bg-[#25321f] ring-[3px] ring-lime"
                          : "bg-[#b8c0ae] hover:bg-[#8d9682]"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div className="order-2 flex items-center gap-2 sm:order-3">
              <span
                aria-live="polite"
                className="mr-2 whitespace-nowrap text-[10px] text-[#7c8570]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(orderedBrands.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous brand"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c6ceba] text-base text-[#293120] transition-colors hover:bg-lime disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex >= orderedBrands.length - 1}
                aria-label="Next brand"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c6ceba] text-base text-[#293120] transition-colors hover:bg-lime disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default BrandDeck;
