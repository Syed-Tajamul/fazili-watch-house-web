"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container, Eyebrow, Img } from "@/components/general/BaseComponents";
import type {
  BrandEditorialPreset,
  DynamicBrandStyle,
} from "@/lib/brand-presets";
import type { Watch, WatchBrand } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

interface BrandHeroProps {
  brand: WatchBrand;
  preset?: BrandEditorialPreset;
  dynamicStyle?: DynamicBrandStyle;
  products: Watch[];
}

function MultilineHeadline({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </>
  );
}

const BrandLogoBadge: React.FC<{
  brandName: string;
  logoSrc?: string;
  themeClass: string;
  badgeStyle?: React.CSSProperties;
}> = ({ brandName, logoSrc, themeClass, badgeStyle }) => {
  if (!logoSrc) {
    return (
      <span className="inline-block font-mono text-sm font-bold uppercase tracking-[0.18em] mb-7">
        {brandName}
      </span>
    );
  }
  return (
    <span className={cn("authentic-logo", themeClass)} style={badgeStyle}>
      <Img src={logoSrc} alt={brandName} width={180} height={50} />
    </span>
  );
};

export const BrandHero: React.FC<BrandHeroProps> = ({
  brand,
  preset,
  dynamicStyle,
  products,
}) => {
  const [clockTime, setClockTime] = React.useState("10:10:00");

  const theme = preset?.theme ?? dynamicStyle?.world ?? brand.theme;
  const tagline = preset?.tagline || "THE FAZLI BRAND EDIT";
  const headline = preset?.headline || brand.name;
  const description =
    preset?.description ||
    brand.description ||
    `Explore authentic ${brand.name} timepieces curated by Fazli Watch House.`;
  const logoSrc = brand.logoUrl || undefined;
  const firstProduct = products[0];
  const secondProduct = products[1] ?? firstProduct;
  const heroPhoto =
    brand.imageUrl || firstProduct?.image || "/assets/favicon.svg";
  const ctaLabel = products.length > 0 ? "Explore the collection" : "Coming soon";

  React.useEffect(() => {
    if (theme !== "casio") return;
    const tick = () =>
      setClockTime(
        new Date().toLocaleTimeString("en-GB", { hour12: false })
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [theme]);

  const ctaButton = (
    <a href="#brand-collection" className="inline-block">
      <Button
        style={
          preset
            ? {
                backgroundColor:
                  theme === "kenneth-cole"
                    ? "#252523"
                    : theme === "tommy-hilfiger"
                      ? "#152743"
                      : theme === "citizen"
                        ? "#27372b"
                        : theme === "titan"
                          ? "#31332b"
                          : preset.accent,
                borderColor:
                  theme === "kenneth-cole"
                    ? "#252523"
                    : theme === "tommy-hilfiger"
                      ? "#152743"
                      : theme === "citizen"
                        ? "#27372b"
                        : theme === "titan"
                          ? "#31332b"
                          : preset.accent,
                color:
                  theme === "police" || theme === "fastrack" || theme === "casio"
                    ? "#101316"
                    : "#ffffff",
              }
            : dynamicStyle
              ? {
                  backgroundColor: dynamicStyle.ctaBg,
                  borderColor: dynamicStyle.ctaBg,
                  color: dynamicStyle.ctaInk,
                }
              : undefined
        }
        variant={
          !preset && !dynamicStyle
            ? brand.theme === "titan"
              ? "primary"
              : "lime"
            : undefined
        }
      >
        {ctaLabel} ↗
      </Button>
    </a>
  );

  const editCopy = (hideLogo = false) => (
    <div className="edit-copy">
      {!hideLogo && (
        <BrandLogoBadge
          brandName={brand.name}
          logoSrc={logoSrc}
          themeClass={theme}
        />
      )}
      <Eyebrow className="brand-eyebrow text-[9px] mb-5 !text-current opacity-80">
        {tagline}
      </Eyebrow>
      <h1>
        <MultilineHeadline text={headline} />
      </h1>
      <p>{description}</p>
      {ctaButton}
    </div>
  );

  // 8 Bespoke Brand Edits
  if (theme === "timex") {
    return (
      <section className="edit-hero edit-timex">
        <Container className="edit-split">
          {editCopy()}
          <figure className="timex-archive">
            <span className="archive-label">THE EVERYDAY ARCHIVE / VOL. 01</span>
            <div className="archive-photo">
              <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
            </div>
            <figcaption>
              A familiar feeling.
              <br />
              <em>A fresh perspective.</em>
              <span>10:10 / ALWAYS A GOOD TIME</span>
            </figcaption>
            <i className="archive-corner" aria-hidden="true" />
          </figure>
        </Container>
        <div className="timex-ribbon">
          A WATCH FOR THE DAYS THAT BECOME STORIES. <span>✳</span> THE FAZLI EDIT.
        </div>
      </section>
    );
  }

  if (theme === "police") {
    return (
      <section className="edit-hero edit-police">
        <Container className="police-grid">
          <div className="police-coordinate">
            FWH / AFTER HOURS EDIT <span>YOUR CITY. YOUR RULES.</span>
          </div>
          {editCopy()}
          <figure className="police-poster">
            <div className="police-grid-light" aria-hidden="true" />
            <span className="poster-number" aria-hidden="true">
              01
            </span>
            <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
            <figcaption>CHROME. CONTRAST. CHARACTER.</figcaption>
            <span className="police-badge">
              MAKE
              <br />
              YOUR
              <br />
              MARK ↗
            </span>
          </figure>
        </Container>
      </section>
    );
  }

  if (theme === "kenneth-cole") {
    return (
      <section className="edit-hero edit-kenneth">
        <Container className="kenneth-grid">
          <div className="kenneth-vertical" aria-hidden="true">
            DESIGN / DAILY / DETAILS
          </div>
          {editCopy()}
          <figure className="kenneth-exhibit">
            <div className="kenneth-arch" />
            <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
            <figcaption>
              <span>OBJECT STUDY / 001</span>
              <strong>
                The beauty of
                <br />
                less, considered.
              </strong>
            </figcaption>
          </figure>
        </Container>
      </section>
    );
  }

  if (theme === "ducati") {
    return (
      <section className="edit-hero edit-ducati">
        <div className="racing-stripe" aria-hidden="true" />
        <Container className="ducati-grid">
          {editCopy()}
          <figure className="ducati-track">
            <div className="track-lines" aria-hidden="true" />
            <span className="track-label">THE RACING-INSPIRED EDIT</span>
            <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
            <figcaption>
              <span>ITALIAN CHARACTER</span>
              <strong>
                BUILT INTO
                <br />
                THE DETAILS.
              </strong>
            </figcaption>
            <div className="pit-lights" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </figure>
        </Container>
        <div className="ducati-strip">
          <span>01 / DESIGN</span>
          <span>02 / CHARACTER</span>
          <span>03 / YOUR NEXT MOVE ↗</span>
        </div>
      </section>
    );
  }

  if (theme === "fossil") {
    return (
      <section className="edit-hero edit-fossil">
        <Container className="fossil-grid">
          {editCopy()}
          <figure className="fossil-scrapbook">
            <span className="fossil-tape" aria-hidden="true" />
            <div className="fossil-polaroid">
              <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
              <figcaption>GOOD DAYS. GREAT COMPANY.</figcaption>
            </div>
            <span className="fossil-note">
              The best things
              <br />
              <em>get a little character.</em>
            </span>
            <span className="fossil-stamp">
              THE
              <br />
              EVERYDAY
              <br />
              KEEPER ✳
            </span>
          </figure>
        </Container>
      </section>
    );
  }

  if (theme === "tommy-hilfiger") {
    return (
      <section className="edit-hero edit-tommy">
        <Container className="tommy-grid">
          {editCopy()}
          <figure className="tommy-postcard">
            <div className="tommy-porthole">
              <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
            </div>
            <figcaption>
              <span>THE WEEKEND CLUB</span>
              <strong>
                On your wrist.
                <br />
                Off the clock.
              </strong>
            </figcaption>
            <span className="tommy-postmark" aria-hidden="true">
              FWH
              <br />
              THE COASTAL EDIT
              <br />↗
            </span>
          </figure>
        </Container>
        <div className="tommy-flag-line" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </section>
    );
  }

  if (theme === "citizen") {
    return (
      <section className="edit-hero edit-citizen">
        <Container className="citizen-grid">
          <figure className="citizen-light">
            <div className="light-halo" aria-hidden="true" />
            <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
            <figcaption>LIGHT / FORM / POSSIBILITY</figcaption>
          </figure>
          {editCopy()}
          <div className="citizen-index">
            <span>LOOK CLOSER</span>
            <span aria-hidden="true">●</span>
            <span>FIND YOUR NEXT MOMENT ↗</span>
          </div>
        </Container>
      </section>
    );
  }

  if (theme === "armani-exchange") {
    return (
      <section className="edit-hero edit-armani">
        <Container className="armani-grid">
          <div className="armani-top">
            <BrandLogoBadge
              brandName={brand.name}
              logoSrc={logoSrc}
              themeClass={theme}
            />
            <span>THE CITY EDIT / FAZLI WATCH HOUSE</span>
          </div>
          {editCopy(true)}
          <figure className="armani-object">
            <span className="armani-cross" aria-hidden="true">
              ×
            </span>
            <Img src={heroPhoto} alt={`${brand.name} watch`} className="edit-photo" />
            <figcaption>CONTRAST, WITH CONFIDENCE.</figcaption>
          </figure>
        </Container>
      </section>
    );
  }

  const customBadgeStyle =
    !preset && dynamicStyle && logoSrc
      ? { ...dynamicStyle.deckLogoStyle, padding: "10px 16px" }
      : undefined;

  // Fastrack / Sport World
  if (theme === "fastrack") {
    return (
      <>
        <section className="curated-hero curated-sport">
          <div className="sport-grid-lines" aria-hidden="true" />
          <Container className="curated-hero-inner">
            <div className="brand-lead">
              <BrandLogoBadge
                brandName={brand.name}
                logoSrc={logoSrc}
                themeClass={theme}
                badgeStyle={customBadgeStyle}
              />
              <Eyebrow
                className={cn("text-[9px] mb-5", preset && "!text-lime")}
                style={
                  !preset && dynamicStyle
                    ? { color: dynamicStyle.eyebrowColor }
                    : undefined
                }
              >
                {tagline}
              </Eyebrow>
              <h1>
                <MultilineHeadline text={headline} />
              </h1>
              <p>{description}</p>
              {ctaButton}
              <div className="brand-hero-foot">
                CURATED BY FAZLI WATCH HOUSE <span>↓</span>
              </div>
            </div>

            <div className="sport-visual">
              <div className="sport-orbit" aria-hidden="true" />
              <div className="sport-photo">
                <Img src={heroPhoto} alt={`${brand.name} campaign`} />
                <span className="sport-photo-label">
                  OFF THE CLOCK. ON YOUR TERMS.
                </span>
              </div>
              {secondProduct && (
                <Link
                  href={buildRoute(AppRoutes.Product, { id: secondProduct.uuid })}
                  className="sport-watch"
                >
                  <Img src={secondProduct.image} alt={secondProduct.name} />
                  <span>{secondProduct.name} ↗</span>
                </Link>
              )}
              <span className="sport-sticker">
                GO
                <br />
                YOUR
                <br />
                OWN WAY ↗
              </span>
              <div className="sport-cross" aria-hidden="true">
                ✳
              </div>
            </div>
          </Container>
        </section>
        <div className="brand-marquee" aria-hidden="true">
          <div>
            {Array.from({ length: 5 })
              .map(
                () =>
                  "YOUR TIME. YOUR RULES.   ↗   MAKE YOUR OWN MOVES.   ✳   "
              )
              .join("")}
          </div>
        </div>
      </>
    );
  }

  // Casio / Digital World
  if (theme === "casio") {
    return (
      <section className="curated-hero curated-digital">
        <Container className="curated-hero-inner">
          <div className="brand-lead">
            <BrandLogoBadge
              brandName={brand.name}
              logoSrc={logoSrc}
              themeClass={theme}
              badgeStyle={customBadgeStyle}
            />
            <Eyebrow
              className={cn("text-[9px] mb-5", preset && "!text-[#d1ee80]")}
              style={
                !preset && dynamicStyle
                  ? { color: dynamicStyle.eyebrowColor }
                  : undefined
              }
            >
              {tagline}
            </Eyebrow>
            <h1>
              <MultilineHeadline text={headline} />
            </h1>
            <p>{description}</p>
            {ctaButton}
            <div className="brand-hero-foot">
              CURATED BY FAZLI WATCH HOUSE <span>↓</span>
            </div>
          </div>

          <div className="digital-visual">
            <div className="digital-screen">
              <div className="digital-screen-top">
                <span>FWH / {brand.name.toUpperCase()}</span>
                <span className="signal-dot">● REC</span>
              </div>
              <Img
                src={heroPhoto}
                alt={`${brand.name} editorial`}
                className="digital-editorial"
              />
              <div className="digital-clock">
                <span>{clockTime}</span>
                <small>MAKE EVERY SECOND YOURS</small>
              </div>
            </div>
            <span className="digital-coordinate">
              [ EVERYDAY ICONS / ALWAYS ON ]
            </span>
          </div>
        </Container>
      </section>
    );
  }

  // Titan & Editorial World (default for Titan + any custom brand)
  return (
    <section className="curated-hero curated-editorial">
      <Container className="curated-hero-inner">
        <div className="brand-lead">
          <BrandLogoBadge
            brandName={brand.name}
            logoSrc={logoSrc}
            themeClass="titan"
            badgeStyle={customBadgeStyle}
          />
          <Eyebrow
            className={cn(
              "text-[9px] mb-5",
              preset && "!text-[#2a2925]/70"
            )}
            style={
              !preset && dynamicStyle
                ? { color: dynamicStyle.eyebrowColor }
                : undefined
            }
          >
            {tagline}
          </Eyebrow>
          <h1>
            <MultilineHeadline text={headline} />
          </h1>
          <p>{description}</p>
          {ctaButton}
          <div className="brand-hero-foot">
            CURATED BY FAZLI WATCH HOUSE <span>↓</span>
          </div>
        </div>

        <div className="editorial-visual">
          <Img
            src={heroPhoto}
            alt={`${brand.name} editorial`}
            className="editorial-main"
          />
          <div className="editorial-frame" aria-hidden="true" />
          <span className="editorial-stamp">
            A MOMENT
            <br />
            WORTH KEEPING.
          </span>
          {firstProduct && (
            <Link
              href={buildRoute(AppRoutes.Product, { id: firstProduct.uuid })}
              className="editorial-watch"
            >
              <Img src={firstProduct.image} alt={firstProduct.name} />
              <span>{firstProduct.name} ↗</span>
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
};

export default BrandHero;
