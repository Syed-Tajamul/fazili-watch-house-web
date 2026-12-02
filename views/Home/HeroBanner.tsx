"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";

import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import WalkInModal from "@/components/modals/WalkInModal";
import type { Watch } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";

import ArrivalsDeck from "./ArrivalsDeck";

interface HeroBannerProps {
  watches: Watch[];
  isLoadingProducts: boolean;
  tickerWords: string[];
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  watches,
  isLoadingProducts,
  tickerWords,
}) => {
  const router = useRouter();
  const [walkInOpen, setWalkInOpen] = React.useState(false);

  const handleWalkInComplete = React.useCallback(() => {
    setWalkInOpen(false);
    router.push(AppRoutes.Shop);
  }, [router]);
  return (
    <>
      <section className="bg-forest text-cream relative overflow-hidden">
        <Container className="grid grid-cols-1 md:grid-cols-[1.02fr_1fr] min-h-[570px] items-center gap-6 py-8 md:py-4">
          <Div className="relative z-10 py-6 md:py-12">
            <Eyebrow className="text-lime">WELCOME TO YOUR NEW WATCH SPOT</Eyebrow>
            <h1 className="text-[48px] sm:text-[62px] lg:text-[78px] font-semibold leading-[1.02] tracking-[-0.055em]">
              Good times.
              <br />
              <em
                className="text-lime font-normal italic tracking-[-0.04em]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                Great watches.
              </em>
            </h1>
            <p className="text-[#bfc5b6] max-w-[335px] text-sm leading-[1.8] my-6">
              A little retro soul. A whole lot of character.
              <br />
              Discover watches that feel like you, at Fazli Watch House.
            </p>
            <Flex className="gap-5 flex-wrap">
              <Link href={AppRoutes.Shop}>
                <Button variant="lime">Find your next watch ↗</Button>
              </Link>
              <button
                type="button"
                onClick={() => setWalkInOpen(true)}
                className="inline-flex items-center gap-2.5 text-xs text-[#dbe0d4] hover:text-white py-2.5 transition-colors cursor-pointer"
              >
                <Icon icon="lucide:play" width={15} height={15} />
                Step inside the store
              </button>
            </Flex>
            <Flex className="mt-11 gap-3.5 text-[#c0c9b5] font-mono text-[10px] uppercase tracking-[0.07em]">
              <span className="w-1.5 h-1.5 bg-lime shrink-0" />
              <span>REAL BRANDS. EVERYDAY ICONS. YOUR NEXT CHAPTER.</span>
            </Flex>
          </Div>

          <ArrivalsDeck watches={watches} isLoading={isLoadingProducts} />
        </Container>
      </section>

      <div
        role="region"
        aria-label="Our watch brands"
        className="bg-lime py-3.5 overflow-hidden border-b border-ink/10"
      >
        <div className="flex gap-8 items-center whitespace-nowrap w-max animate-marquee text-[11px] tracking-[0.12em] font-bold uppercase text-ink">
          {[...tickerWords, ...tickerWords].map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <span>{word}</span>
              <span aria-hidden="true" className="text-sm">
                ✦
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
      {walkInOpen && (
        <WalkInModal open={walkInOpen} onComplete={handleWalkInComplete} />
      )}
    </>
  );
};

export default HeroBanner;
