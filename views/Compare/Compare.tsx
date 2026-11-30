"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow } from "@/components/general/BaseComponents";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";

import CompareTable from "./CompareTable";

export const Compare: React.FC = () => {
  const { products, compare, toggleCompare, clearCompare, addToCart, setCartOpen } =
    useStore();

  const watches = products.filter((p) => compare.includes(p.uuid));

  return (
    <Container className="pb-16">
      <div className="flex gap-2.5 text-[11px] text-olive py-6">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span>Compare watches</span>
      </div>

      <Div className="flex items-end justify-between gap-4 pb-8 flex-wrap">
        <Div>
          <Eyebrow>SIDE BY SIDE</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">
            Compare watches.
          </h1>
        </Div>
        {watches.length > 0 && (
          <Button variant="outline" size="small" onClick={clearCompare}>
            Clear comparison
          </Button>
        )}
      </Div>

      {watches.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-3xl font-bold text-ink">
            No watches selected yet.
          </h2>
          <p className="text-sm text-olive my-4">
            Tap &quot;+ Compare&quot; on up to 3 watches from `/shop` to compare
            specs side by side.
          </p>
          <Link href={AppRoutes.Shop}>
            <Button>Find watches to compare ↗</Button>
          </Link>
        </div>
      ) : (
        <CompareTable
          watches={watches}
          toggleCompare={toggleCompare}
          addToCart={addToCart}
          setCartOpen={setCartOpen}
        />
      )}
    </Container>
  );
};

export default Compare;
