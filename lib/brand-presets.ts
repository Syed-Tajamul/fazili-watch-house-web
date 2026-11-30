import type React from "react";

export type BrandEditTheme =
  | "titan"
  | "fastrack"
  | "casio"
  | "timex"
  | "police"
  | "kenneth-cole"
  | "ducati"
  | "fossil"
  | "tommy-hilfiger"
  | "citizen"
  | "armani-exchange";

export interface BrandEditorialPreset {
  theme: BrandEditTheme;
  order: number;
  tagline: string;
  headline: string;
  description: string;
  accent: string;
  collectionHeading: string;
  // Deck card presentation
  deckLogoClassName: string;
  deckCardClassName: string;
  deckDividerClassName: string;
  deckHeadingClassName: string;
  deckHeadingStyle: React.CSSProperties;
  deckImageFocus?: string;
  deckImageClassName?: string;
}

export const BRAND_EDITORIAL_PRESETS: Record<BrandEditTheme, BrandEditorialPreset> = {
  titan: {
    theme: "titan",
    order: 1,
    tagline: "The art of everyday elegance",
    headline: "Time,\nbeautifully\nconsidered.",
    description:
      "Mechanical details. Rich textures. A collection for the moments you want to keep.",
    accent: "#cfa96e",
    collectionHeading: "Your next everyday icon.",
    deckLogoClassName: "bg-[#252a23] w-[155px] px-4 py-2.5",
    deckCardClassName: "bg-[#ece5d9] text-[#292b23] border-[#d9dacd]",
    deckDividerClassName: "border-[#bbb3a0]/40",
    deckHeadingClassName:
      "text-[28px] md:text-[34px] xl:text-[38px] leading-[1.07] tracking-[-0.025em] font-normal",
    deckHeadingStyle: { fontFamily: "'Fraunces', Georgia, serif" },
    deckImageFocus: "50% 52%",
  },
  fastrack: {
    theme: "fastrack",
    order: 2,
    tagline: "Make your own moves",
    headline: "YOUR TIME.\nYOUR RULES.\nZERO FILTER.",
    description:
      "Colour outside the lines. Find a watch with the same energy as your next adventure.",
    accent: "#ddff70",
    collectionHeading: "Your next everyday icon.",
    deckLogoClassName: "bg-[#34216c] w-[160px] px-4 py-2.5",
    deckCardClassName: "bg-[#5337bb] text-white border-[#5337bb]",
    deckDividerClassName: "border-white/25",
    deckHeadingClassName:
      "text-[34px] md:text-[42px] xl:text-[48px] leading-[0.94] font-extrabold uppercase tracking-[-0.01em]",
    deckHeadingStyle: { fontFamily: "'Barlow Condensed', sans-serif" },
    deckImageFocus: "50% 52%",
  },
  casio: {
    theme: "casio",
    order: 3,
    tagline: "Retro soul. Real character.",
    headline: "THE ORIGINAL.\nSTILL AN ICON.",
    description:
      "Familiar faces. Unmistakable character. Digital classics and everyday designs that keep moving forward.",
    accent: "#cbe673",
    collectionHeading: "Your next everyday icon.",
    deckLogoClassName: "bg-[#f7f9ef] w-[150px] px-4 py-2.5",
    deckCardClassName: "bg-[#0e294a] text-[#f1f5ee] border-[#0e294a]",
    deckDividerClassName: "border-white/20",
    deckHeadingClassName:
      "text-[24px] md:text-[28px] xl:text-[31px] leading-[1.14] font-medium tracking-[-0.055em]",
    deckHeadingStyle: { fontFamily: "'IBM Plex Mono', monospace" },
    deckImageFocus: "50% 50%",
  },
  timex: {
    theme: "timex",
    order: 4,
    tagline: "A familiar face. A new chapter.",
    headline: "Good time.\nGreat stories.",
    description:
      "A little nostalgia for your everyday. Discover designs that feel familiar, and find a new favourite to make your own.",
    accent: "#a42c32",
    collectionHeading: "Everyday, with a story.",
    deckLogoClassName: "bg-transparent w-[176px] px-0 py-1",
    deckCardClassName: "bg-[#efe8db] text-[#402e28] border-[#d9dacd]",
    deckDividerClassName: "border-[#402e28]/20",
    deckHeadingClassName:
      "text-[28px] md:text-[34px] xl:text-[38px] leading-[1.07] tracking-[-0.025em] font-normal",
    deckHeadingStyle: { fontFamily: "'Fraunces', Georgia, serif" },
    deckImageFocus: "65% 51%",
  },
  police: {
    theme: "police",
    order: 5,
    tagline: "After hours. Ahead of the crowd.",
    headline: "OWN\nTHE NIGHT.",
    description:
      "Sharp silhouettes. Bold faces. Watches with presence, for a wardrobe with a point of view.",
    accent: "#b7f344",
    collectionHeading: "Find your statement.",
    deckLogoClassName: "bg-white w-[150px] px-4 py-2",
    deckCardClassName: "bg-[#101316] text-[#eff4e9] border-[#101316]",
    deckDividerClassName: "border-white/20",
    deckHeadingClassName:
      "text-[34px] md:text-[42px] xl:text-[46px] leading-[0.95] font-extrabold uppercase tracking-[-0.01em]",
    deckHeadingStyle: { fontFamily: "'Barlow Condensed', sans-serif" },
    deckImageFocus: "36% 68%",
  },
  "kenneth-cole": {
    theme: "kenneth-cole",
    order: 6,
    tagline: "The considered city edit",
    headline: "A quiet\nstatement.",
    description:
      "Clean lines and considered details. A watch that feels as natural with your workday as it does with the rest of your life.",
    accent: "#9c7551",
    collectionHeading: "Your considered collection.",
    deckLogoClassName: "bg-white w-[184px] px-3 py-2",
    deckCardClassName: "bg-[#e3e0db] text-[#252523] border-[#d2cfc7]",
    deckDividerClassName: "border-[#252523]/20",
    deckHeadingClassName:
      "text-[26px] md:text-[32px] xl:text-[36px] leading-[1.08] tracking-[-0.02em] font-normal",
    deckHeadingStyle: { fontFamily: "'Playfair Display', Georgia, serif" },
    deckImageFocus: "50% 55%",
  },
  ducati: {
    theme: "ducati",
    order: 7,
    tagline: "Inspired by the racing spirit",
    headline: "TIME.\nIN THE\nFAST LANE.",
    description:
      "Italian racing character, translated to your wrist. Strong shapes and striking details for people who like to keep moving.",
    accent: "#de1828",
    collectionHeading: "Choose your next gear.",
    deckLogoClassName: "bg-transparent w-[64px] !h-[54px] !min-h-[54px] px-0 py-0",
    deckCardClassName: "bg-[#171719] text-white border-[#171719]",
    deckDividerClassName: "border-white/20",
    deckHeadingClassName:
      "text-[34px] md:text-[42px] xl:text-[46px] leading-[0.95] font-extrabold italic uppercase",
    deckHeadingStyle: { fontFamily: "'Barlow Condensed', sans-serif" },
    deckImageFocus: "65% 46%",
  },
  fossil: {
    theme: "fossil",
    order: 8,
    tagline: "Vintage soul. Everyday character.",
    headline: "Made for\nyour stories.",
    description:
      "Warm leather, clean dials and a little vintage charm. The kind of watch you reach for today, tomorrow, and the day after.",
    accent: "#8e502c",
    collectionHeading: "Find your everyday keeper.",
    deckLogoClassName: "bg-white w-[150px] px-4 py-2",
    deckCardClassName: "bg-[#e3ccac] text-[#493321] border-[#d3bc9c]",
    deckDividerClassName: "border-[#493321]/20",
    deckHeadingClassName:
      "text-[28px] md:text-[34px] xl:text-[38px] leading-[1.07] tracking-[-0.025em] font-normal",
    deckHeadingStyle: { fontFamily: "'Fraunces', Georgia, serif" },
    deckImageFocus: "50% 50%",
  },
  "tommy-hilfiger": {
    theme: "tommy-hilfiger",
    order: 9,
    tagline: "Classic, with a fresh perspective",
    headline: "A little\ncoast. A lot\nof character.",
    description:
      "Navy, crisp lines and an easy sense of style. Bring a little weekend spirit to the everyday.",
    accent: "#c52735",
    collectionHeading: "Your weekend, reimagined.",
    deckLogoClassName: "bg-white w-[166px] px-4 py-2",
    deckCardClassName: "bg-[#152743] text-white border-[#152743]",
    deckDividerClassName: "border-white/20",
    deckHeadingClassName:
      "text-[26px] md:text-[32px] xl:text-[36px] leading-[1.08] tracking-[-0.02em] font-normal",
    deckHeadingStyle: { fontFamily: "'Playfair Display', Georgia, serif" },
    deckImageFocus: "58% 50%",
  },
  citizen: {
    theme: "citizen",
    order: 10,
    tagline: "Look closer. See the possibility.",
    headline: "Brighter\nmoments\nahead.",
    description:
      "Thoughtful watchmaking meets refined design. Explore a world of purposeful details and beautiful possibilities.",
    accent: "#536f54",
    collectionHeading: "A closer look at your next watch.",
    deckLogoClassName: "bg-[#27352d] w-[158px] px-4 py-2.5",
    deckCardClassName: "bg-[#dae3d5] text-[#27372b] border-[#c8d2c2]",
    deckDividerClassName: "border-[#27372b]/20",
    deckHeadingClassName:
      "text-[26px] md:text-[32px] xl:text-[36px] leading-[1.06] tracking-[-0.03em] font-medium",
    deckHeadingStyle: { fontFamily: "'Space Grotesk', sans-serif" },
    deckImageFocus: "57% 50%",
  },
  "armani-exchange": {
    theme: "armani-exchange",
    order: 11,
    tagline: "Your city. Your point of view.",
    headline: "EVERY\nSECOND.\nA STATEMENT.",
    description:
      "Graphic contrast and confident shapes. Add a striking detail to your own everyday uniform.",
    accent: "#314cff",
    collectionHeading: "Define your signature.",
    deckLogoClassName: "bg-white w-[166px] px-4 py-2",
    deckCardClassName: "bg-[#101114] text-white border-[#101114]",
    deckDividerClassName: "border-white/20",
    deckHeadingClassName:
      "text-[26px] md:text-[32px] xl:text-[34px] leading-[1.02] tracking-[-0.03em] font-bold uppercase",
    deckHeadingStyle: { fontFamily: "'Space Grotesk', sans-serif" },
    deckImageFocus: "42% 49%",
    deckImageClassName: "scale-[1.35] group-hover:scale-[1.42]",
  },
};

export function slugifyBrandName(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getBrandPreset(name: string): BrandEditorialPreset | undefined {
  const slug = slugifyBrandName(name);
  return BRAND_EDITORIAL_PRESETS[slug as BrandEditTheme];
}

export type CoreBrandWorld = "titan" | "fastrack" | "casio";

export interface DynamicBrandStyle {
  world: CoreBrandWorld;
  heroBg: string;
  heroInk: string;
  heroMuted: string;
  eyebrowColor: string;
  accent: string;
  frameColor: string;
  shadowColor: string;
  screenBg: string;
  ctaBg: string;
  ctaInk: string;
  deckCardStyle: React.CSSProperties;
  deckLogoStyle: React.CSSProperties;
  deckDividerStyle: React.CSSProperties;
  deckHeadingClassName: string;
  deckHeadingStyle: React.CSSProperties;
}

interface PaletteSeed {
  world: CoreBrandWorld;
  heroBg: string;
  heroInk: string;
  heroMuted: string;
  eyebrowColor: string;
  accent: string;
  frameColor: string;
  shadowColor: string;
  screenBg: string;
  ctaBg: string;
  ctaInk: string;
  badgeBg: string;
  badgeInk: string;
  divider: string;
  cardBorder: string;
}

const WORLD_DECK_TYPOGRAPHY: Record<
  CoreBrandWorld,
  { className: string; style: React.CSSProperties }
> = {
  titan: {
    className:
      "text-[26px] md:text-[32px] leading-[1.08] tracking-[-0.025em] font-normal",
    style: { fontFamily: "'Fraunces', Georgia, serif" },
  },
  fastrack: {
    className:
      "text-[28px] md:text-[34px] xl:text-[38px] leading-[0.9] tracking-[-0.025em] font-extrabold uppercase",
    style: { fontFamily: "'Barlow Condensed', sans-serif" },
  },
  casio: {
    className:
      "text-[22px] md:text-[26px] xl:text-[28px] leading-[1.08] tracking-[-0.04em] font-semibold",
    style: { fontFamily: "'IBM Plex Mono', monospace" },
  },
};

const DYNAMIC_PALETTE_POOL: PaletteSeed[] = [
  {
    world: "titan",
    heroBg: "#0e382b",
    heroInk: "#f4efe4",
    heroMuted: "#cde0d7",
    eyebrowColor: "#e5cb8d",
    accent: "#d6b36a",
    frameColor: "#7ca38e",
    shadowColor: "#071f17",
    screenBg: "#08241b",
    ctaBg: "#d6b36a",
    ctaInk: "#13221a",
    badgeBg: "#f4efe4",
    badgeInk: "#0e382b",
    divider: "rgba(244, 239, 228, 0.22)",
    cardBorder: "#0e382b",
  },
  {
    world: "casio",
    heroBg: "#132642",
    heroInk: "#f6f8fc",
    heroMuted: "#c3d4ea",
    eyebrowColor: "#e8ca8e",
    accent: "#e5c17b",
    frameColor: "#7492ba",
    shadowColor: "#091529",
    screenBg: "#0c1a30",
    ctaBg: "#e5c17b",
    ctaInk: "#111e33",
    badgeBg: "#f6f8fc",
    badgeInk: "#132642",
    divider: "rgba(246, 248, 252, 0.22)",
    cardBorder: "#132642",
  },
  {
    world: "fastrack",
    heroBg: "#5c1721",
    heroInk: "#fdf6f3",
    heroMuted: "#f0ced3",
    eyebrowColor: "#f7d49a",
    accent: "#f2c179",
    frameColor: "#cf838d",
    shadowColor: "#330a10",
    screenBg: "#3d0d14",
    ctaBg: "#f2c179",
    ctaInk: "#3a0d14",
    badgeBg: "#fdf6f3",
    badgeInk: "#4a121a",
    divider: "rgba(253, 246, 243, 0.22)",
    cardBorder: "#5c1721",
  },
  {
    world: "casio",
    heroBg: "#263340",
    heroInk: "#f4f7f9",
    heroMuted: "#c4d1dc",
    eyebrowColor: "#b8f08c",
    accent: "#9be564",
    frameColor: "#879eb3",
    shadowColor: "#141d26",
    screenBg: "#19232e",
    ctaBg: "#9be564",
    ctaInk: "#18212b",
    badgeBg: "#f4f7f9",
    badgeInk: "#1c2630",
    divider: "rgba(244, 247, 249, 0.22)",
    cardBorder: "#263340",
  },
  {
    world: "titan",
    heroBg: "#253320",
    heroInk: "#f5f5ec",
    heroMuted: "#cfd9c6",
    eyebrowColor: "#d1ee80",
    accent: "#d1ee80",
    frameColor: "#879c7b",
    shadowColor: "#141c11",
    screenBg: "#182215",
    ctaBg: "#d1ee80",
    ctaInk: "#1d2619",
    badgeBg: "#f5f5ec",
    badgeInk: "#1d2619",
    divider: "rgba(245, 245, 236, 0.22)",
    cardBorder: "#253320",
  },
  {
    world: "titan",
    heroBg: "#dce6f0",
    heroInk: "#162638",
    heroMuted: "#39526b",
    eyebrowColor: "#23548c",
    accent: "#1e4d82",
    frameColor: "#8ea8c4",
    shadowColor: "#9cb1c7",
    screenBg: "#112236",
    ctaBg: "#162638",
    ctaInk: "#ffffff",
    badgeBg: "#162638",
    badgeInk: "#ffffff",
    divider: "rgba(22, 38, 56, 0.16)",
    cardBorder: "#c4d3e3",
  },
  {
    world: "titan",
    heroBg: "#36251b",
    heroInk: "#faf3ea",
    heroMuted: "#e0cbb7",
    eyebrowColor: "#efc38d",
    accent: "#e8b474",
    frameColor: "#a8876d",
    shadowColor: "#1f140d",
    screenBg: "#241710",
    ctaBg: "#e8b474",
    ctaInk: "#261810",
    badgeBg: "#faf3ea",
    badgeInk: "#2c1d14",
    divider: "rgba(250, 243, 234, 0.22)",
    cardBorder: "#36251b",
  },
  {
    world: "fastrack",
    heroBg: "#803724",
    heroInk: "#fff7f2",
    heroMuted: "#f4cfc4",
    eyebrowColor: "#ffe082",
    accent: "#ffe082",
    frameColor: "#d48d7a",
    shadowColor: "#4a1c10",
    screenBg: "#572214",
    ctaBg: "#ffe082",
    ctaInk: "#3a160c",
    badgeBg: "#fff7f2",
    badgeInk: "#5e2517",
    divider: "rgba(255, 247, 242, 0.22)",
    cardBorder: "#803724",
  },
  {
    world: "fastrack",
    heroBg: "#341e3c",
    heroInk: "#faf5fc",
    heroMuted: "#dfc9e8",
    eyebrowColor: "#ddff70",
    accent: "#ddff70",
    frameColor: "#9e7aaa",
    shadowColor: "#1c0e21",
    screenBg: "#221229",
    ctaBg: "#ddff70",
    ctaInk: "#221229",
    badgeBg: "#faf5fc",
    badgeInk: "#2a1632",
    divider: "rgba(250, 245, 252, 0.22)",
    cardBorder: "#341e3c",
  },
  {
    world: "casio",
    heroBg: "#dfe4df",
    heroInk: "#1c231d",
    heroMuted: "#485449",
    eyebrowColor: "#2b5739",
    accent: "#2d5a3c",
    frameColor: "#99a89a",
    shadowColor: "#a7b3a8",
    screenBg: "#152118",
    ctaBg: "#1c231d",
    ctaInk: "#ffffff",
    badgeBg: "#1c231d",
    badgeInk: "#ffffff",
    divider: "rgba(28, 35, 29, 0.16)",
    cardBorder: "#c5cdc5",
  },
];

const CORE_WORLDS: CoreBrandWorld[] = ["titan", "fastrack", "casio"];

export function hashBrandSeed(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getFallbackWorldForKey(value: string): CoreBrandWorld {
  return CORE_WORLDS[hashBrandSeed(value) % CORE_WORLDS.length];
}

function toDynamicBrandStyle(seed: PaletteSeed): DynamicBrandStyle {
  const typo = WORLD_DECK_TYPOGRAPHY[seed.world];
  return {
    world: seed.world,
    heroBg: seed.heroBg,
    heroInk: seed.heroInk,
    heroMuted: seed.heroMuted,
    eyebrowColor: seed.eyebrowColor,
    accent: seed.accent,
    frameColor: seed.frameColor,
    shadowColor: seed.shadowColor,
    screenBg: seed.screenBg,
    ctaBg: seed.ctaBg,
    ctaInk: seed.ctaInk,
    deckCardStyle: {
      backgroundColor: seed.heroBg,
      color: seed.heroInk,
      borderColor: seed.cardBorder,
    },
    deckLogoStyle: {
      backgroundColor: seed.badgeBg,
      color: seed.badgeInk,
    },
    deckDividerStyle: {
      borderColor: seed.divider,
    },
    deckHeadingClassName: typo.className,
    deckHeadingStyle: typo.style,
  };
}

function generateOverflowPalette(
  seedHash: number,
  overflowIndex: number
): DynamicBrandStyle {
  // Golden angle guarantees arbitrarily many brands never share matching hues
  const hue = Math.round(((seedHash % 360) + overflowIndex * 137.508) % 360);
  const accentHue = (hue + 42) % 360;
  const isDark = overflowIndex % 2 === 0;
  const world = CORE_WORLDS[(seedHash + overflowIndex) % CORE_WORLDS.length];

  if (isDark) {
    return toDynamicBrandStyle({
      world,
      heroBg: `hsl(${hue}, 38%, 19%)`,
      heroInk: "#f7f6f1",
      heroMuted: `hsl(${hue}, 24%, 80%)`,
      eyebrowColor: `hsl(${accentHue}, 75%, 74%)`,
      accent: `hsl(${accentHue}, 75%, 68%)`,
      frameColor: `hsl(${hue}, 28%, 52%)`,
      shadowColor: `hsl(${hue}, 44%, 10%)`,
      screenBg: `hsl(${hue}, 42%, 12%)`,
      ctaBg: `hsl(${accentHue}, 75%, 68%)`,
      ctaInk: "#171a14",
      badgeBg: "#f7f6f1",
      badgeInk: `hsl(${hue}, 40%, 17%)`,
      divider: "rgba(247, 246, 241, 0.22)",
      cardBorder: `hsl(${hue}, 38%, 23%)`,
    });
  }

  return toDynamicBrandStyle({
    world,
    heroBg: `hsl(${hue}, 28%, 89%)`,
    heroInk: `hsl(${hue}, 34%, 14%)`,
    heroMuted: `hsl(${hue}, 20%, 34%)`,
    eyebrowColor: `hsl(${hue}, 46%, 28%)`,
    accent: `hsl(${hue}, 48%, 32%)`,
    frameColor: `hsl(${hue}, 24%, 64%)`,
    shadowColor: `hsl(${hue}, 20%, 70%)`,
    screenBg: `hsl(${hue}, 36%, 15%)`,
    ctaBg: `hsl(${hue}, 38%, 16%)`,
    ctaInk: "#ffffff",
    badgeBg: `hsl(${hue}, 36%, 16%)`,
    badgeInk: "#ffffff",
    divider: `hsla(${hue}, 34%, 14%, 0.16)`,
    cardBorder: `hsl(${hue}, 22%, 78%)`,
  });
}

export function sortBrandsByEditorialOrder<T extends { name: string }>(
  brands: T[]
): T[] {
  return [...brands].sort((a, b) => {
    const orderA = getBrandPreset(a.name)?.order ?? 100;
    const orderB = getBrandPreset(b.name)?.order ?? 100;
    if (orderA !== orderB) return orderA - orderB;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Assigns collision-free palettes to brands without a bespoke preset so no two
 * co-existing brands look alike in BrandDeck or on /brand/[id].
 */
export function resolveDynamicBrandStyleMap(
  brands: Array<{ uuid: string; name: string }>
): Map<string, DynamicBrandStyle> {
  const result = new Map<string, DynamicBrandStyle>();
  const usedPoolIndices = new Set<number>();
  let overflowCount = 0;

  for (const brand of sortBrandsByEditorialOrder(brands)) {
    if (getBrandPreset(brand.name)) continue;

    const key = `${slugifyBrandName(brand.name)}:${brand.uuid}`;
    const seed = hashBrandSeed(key);

    if (usedPoolIndices.size < DYNAMIC_PALETTE_POOL.length) {
      let idx = seed % DYNAMIC_PALETTE_POOL.length;
      while (usedPoolIndices.has(idx)) {
        idx = (idx + 1) % DYNAMIC_PALETTE_POOL.length;
      }
      usedPoolIndices.add(idx);
      result.set(brand.uuid, toDynamicBrandStyle(DYNAMIC_PALETTE_POOL[idx]));
    } else {
      result.set(brand.uuid, generateOverflowPalette(seed, overflowCount));
      overflowCount += 1;
    }
  }

  return result;
}

export function resolveFallbackDynamicBrandStyle(brand: {
  uuid: string;
  name: string;
}): DynamicBrandStyle {
  const key = `${slugifyBrandName(brand.name)}:${brand.uuid}`;
  const seed = hashBrandSeed(key);
  return toDynamicBrandStyle(
    DYNAMIC_PALETTE_POOL[seed % DYNAMIC_PALETTE_POOL.length]
  );
}
