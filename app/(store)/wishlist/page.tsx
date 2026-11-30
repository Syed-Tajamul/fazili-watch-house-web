import type { Metadata } from "next";
import Wishlist from "@/views/Wishlist/Wishlist";

export const metadata: Metadata = {
  title: "Saved watches",
  description: "Your saved watches wishlist at Fazli Watch House.",
};

export default function WishlistPage() {
  return <Wishlist />;
}
