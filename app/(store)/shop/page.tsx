import { Suspense } from "react";
import type { Metadata } from "next";
import Shop from "@/views/Shop/Shop";

export const metadata: Metadata = {
  title: "All Watches",
  description:
    "Explore the full Fazli Watch House collection across Titan, Fastrack, and Casio.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-xs text-olive">Loading watches...</div>}>
      <Shop />
    </Suspense>
  );
}
