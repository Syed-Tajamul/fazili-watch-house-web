"use client";

import React from "react";
import Link from "next/link";

import { Container, Div, Eyebrow } from "@/components/general/BaseComponents";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";

import WishlistItems from "./WishlistItems";

export const Wishlist: React.FC = () => {
  const { products, wishlist, authUser } = useStore();
  const saved = products.filter(
    (p) => wishlist.includes(p.uuid) || wishlist.includes(String(p.backendId))
  );

  return (
    <Container className="pb-16">
      <div className="flex gap-2.5 text-[11px] text-olive py-6">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span>Saved watches</span>
      </div>

      <Div className="pb-8">
        <Eyebrow>YOUR SHORTLIST</Eyebrow>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">
          Saved watches.
        </h1>
        <p className="text-sm text-olive mt-2">
          {authUser
            ? `${saved.length} ${saved.length === 1 ? "watch" : "watches"} saved in your wishlist.`
            : "Sign in to view and save watches in your wishlist."}
        </p>
      </Div>

      <WishlistItems
        watches={saved}
        isLoggedIn={Boolean(authUser)}
      />
    </Container>
  );
};

export default Wishlist;
