"use client";

import type React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

import { Div, Flex, Img } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { formatMoney, type WatchProduct } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

export interface ProductCardProps {
  product: WatchProduct;
  index?: number;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index = 0,
  className,
}) => {
  const { wishlist, compare, addToCart, toggleWishlist, toggleCompare } =
    useStore();

  const isSaved =
    wishlist.includes(product.uuid) ||
    wishlist.includes(String(product.backendId));
  const isComparing = compare.includes(product.uuid);
  const hasDiscount = product.mrp > product.price;
  const discountPct = hasDiscount
    ? Math.round((1 - product.price / product.mrp) * 100)
    : 0;

  const badgeText =
    product.stock === 0
      ? "Sold out"
      : hasDiscount
        ? "Good deal"
        : index % 3 === 0
          ? "The edit"
          : "Everyday icon";

  const productHref = buildRoute(AppRoutes.Product, { id: product.uuid });

  return (
    <article className={cn("min-w-0 flex flex-col", className)}>
      <Div className="relative bg-surface-photo rounded-[4px] h-[250px] sm:h-[274px] overflow-hidden group">
        <Link
          href={productHref}
          aria-label={`View ${product.name}`}
          className="block w-full h-full"
        >
          <Img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className="w-full h-full object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
          />
        </Link>

        <Label
          variant={hasDiscount ? "sale" : "edit"}
          className="absolute left-3 top-3.5 z-10"
        >
          {badgeText}
        </Label>

        <button
          type="button"
          aria-label={`${isSaved ? "Unsave" : "Save"} ${product.name}`}
          aria-pressed={isSaved}
          onClick={() => toggleWishlist(product)}
          className={cn(
            "absolute right-2.5 top-2.5 w-8 h-8 rounded-full flex items-center justify-center z-10 cursor-pointer transition-colors",
            isSaved ? "bg-lime text-ink" : "bg-cream/80 text-ink hover:bg-cream"
          )}
        >
          <Icon
            icon={isSaved ? "mdi:heart" : "mdi:heart-outline"}
            width={17}
            height={17}
          />
        </button>
      </Div>

      <Div className="pt-4 flex-1 flex flex-col">
        <Div className="font-mono text-[9px] uppercase tracking-[0.1em] text-olive mb-1">
          {product.brand}
        </Div>

        <Link href={productHref} className="hover:underline">
          <h3 className="text-sm font-semibold leading-snug text-ink truncate">
            {product.name}
          </h3>
        </Link>

        <p className="text-[11px] text-olive mt-0.5">
          {product.category} · {product.color}
        </p>

        <Flex className="gap-2 mt-2.5 text-[13px] font-bold text-ink flex-wrap">
          <span>{formatMoney(product.price)}</span>
          {hasDiscount && (
            <>
              <del className="text-[11px] font-normal text-olive">
                {formatMoney(product.mrp)}
              </del>
              <span className="text-[10px] font-medium text-olive-dark">
                {discountPct}% off
              </span>
            </>
          )}
        </Flex>

        <span className="text-[10px] text-olive mt-0.5">
          {product.gstRate > 0
            ? `Includes GST ${product.gstRate}%`
            : "Tax included"}
        </span>

        <div className="mt-auto pt-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleCompare(product.uuid)}
            className={cn(
              "w-full py-2 px-3 rounded-[3px] border text-xs font-medium cursor-pointer transition-colors",
              isComparing
                ? "bg-ink text-white border-ink"
                : "bg-transparent text-olive border-border-subtle hover:border-ink hover:text-ink"
            )}
          >
            {isComparing ? "✓ Comparing" : "+ Compare"}
          </button>

          <button
            type="button"
            disabled={product.stock < 1}
            onClick={() => addToCart(product, 1)}
            className="w-full py-2.5 px-3 rounded-[3px] border border-border-subtle bg-cream hover:bg-surface-warm hover:border-ink text-ink text-xs font-semibold cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {product.stock < 1 ? "Out of stock" : "Add to bag +"}
          </button>
        </div>
      </Div>
    </article>
  );
};

export default ProductCard;
