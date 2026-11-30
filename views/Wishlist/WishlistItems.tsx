"use client";

import React from "react";
import Link from "next/link";
import Button from "@/components/buttons/Button";
import ProductCard from "@/components/cards/ProductCard";
import type { Watch } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";

interface WishlistItemsProps {
  watches: Watch[];
  isLoggedIn: boolean;
}

export const WishlistItems: React.FC<WishlistItemsProps> = ({
  watches,
  isLoggedIn,
}) => {
  if (!isLoggedIn) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold text-ink">Sign in required.</h2>
        <p className="text-sm text-olive my-4">
          Sign in to save your favourite watches and access them anytime.
        </p>
        <Link href={AppRoutes.Account}>
          <Button variant="lime">Sign in on Account ↗</Button>
        </Link>
      </div>
    );
  }

  if (watches.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold text-ink">
          No saved watches yet.
        </h2>
        <p className="text-sm text-olive my-4">
          Tap the heart icon on any watch to save it to your wishlist.
        </p>
        <Link href={AppRoutes.Shop}>
          <Button>Explore all watches ↗</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
      {watches.map((watch, idx) => (
        <ProductCard key={watch.uuid} product={watch} index={idx} />
      ))}
    </div>
  );
};

export default WishlistItems;
