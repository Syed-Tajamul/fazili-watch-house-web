import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import QueryWrapper from "@/providers/QueryWrapper";
import { StoreProvider } from "@/providers/StoreProvider";
import "./globals.css";
import "./brand-pages.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Fazli Watch House — Find your kind of time",
    template: "%s — Fazli Watch House",
  },
  description:
    "Discover your next everyday icon at Fazli Watch House. Explore Titan, Fastrack and Casio watches in a store with a little retro soul.",
  icons: {
    icon: "/assets/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <QueryWrapper>
          <StoreProvider>{children}</StoreProvider>
        </QueryWrapper>
      </body>
    </html>
  );
}
