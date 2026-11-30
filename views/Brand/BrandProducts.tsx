"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import ProductCard from "@/components/cards/ProductCard";
import { Container, Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import type { WatchBrand, Watch } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";

interface BrandProductsProps {
  brand: WatchBrand;
  products: Watch[];
  collectionHeading?: string;
}

export const BrandProducts: React.FC<BrandProductsProps> = ({
  brand,
  products,
  collectionHeading = "Your next everyday icon.",
}) => {
  return (
    <Container id="brand-collection" className="py-12 md:py-14">
      <Flex className="items-end justify-between gap-4 mb-8 flex-wrap">
        <Div>
          <Eyebrow>THE {brand.name.toUpperCase()} COLLECTION</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            {collectionHeading}
          </h2>
        </Div>
        {products.length > 0 ? (
          <Link
            href={`${AppRoutes.Shop}?brand=${encodeURIComponent(brand.name)}`}
            className="text-xs font-medium border-b border-ink pb-1 inline-flex items-center gap-3 hover:opacity-75"
          >
            Shop {brand.name} <span>↗</span>
          </Link>
        ) : (
          <span className="text-xs font-mono uppercase tracking-wider text-olive">
            Coming soon
          </span>
        )}
      </Flex>

      {products.length === 0 ? (
        <div className="rounded-[4px] border border-dashed border-border-strong bg-surface-photo/60 p-8 text-center">
          <strong className="block text-base text-ink">
            {brand.name} · Coming soon
          </strong>
          <p className="mx-auto my-3 max-w-md text-xs leading-relaxed text-olive">
            New favourites are on the horizon. Discover the watches currently
            available in the Fazli edit.
          </p>
          <Link href={AppRoutes.Shop}>
            <Button variant="outline" size="small">
              Explore all watches ↗
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {products.map((watch, idx) => (
            <ProductCard key={watch.uuid} product={watch} index={idx} />
          ))}
        </div>
      )}
    </Container>
  );
};

export default BrandProducts;
