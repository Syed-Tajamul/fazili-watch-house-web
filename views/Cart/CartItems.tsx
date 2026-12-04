"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

import { Div, Flex, Img } from "@/components/general/BaseComponents";
import type { CartLineItem } from "@/lib/store-data";
import { formatMoney, STORE_CONFIG } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";

interface CartItemsProps {
  items: CartLineItem[];
  subtotal: number;
  updateCartQty: (cartItemId: number, qty: number) => void;
  removeFromCart: (cartItemId: number) => void;
}

export const CartItems: React.FC<CartItemsProps> = ({
  items,
  subtotal,
  updateCartQty,
  removeFromCart,
}) => {
  const remaining = Math.max(
    0,
    STORE_CONFIG.shippingThreshold - subtotal
  );
  const progress = Math.min(
    100,
    Math.round((subtotal / STORE_CONFIG.shippingThreshold) * 100)
  );

  return (
    <Div className="bg-white border border-border-cream rounded-[4px] p-6">
      <Div className="bg-[#e9efdd] p-3.5 rounded-[3px] text-[11px] text-ink mb-4">
        {remaining > 0
          ? `Add ${formatMoney(remaining)} more for free shipping.`
          : "Free shipping unlocked."}
        <div className="h-1 bg-[#d4ddc1] mt-2">
          <div
            className="h-full bg-[#728c36]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Div>

      <div className="divide-y divide-border-cream">
        {items.map((line) => (
          <div
            key={line.cartItemId}
            className="grid grid-cols-[75px_1fr_32px] gap-4 py-5 items-center"
          >
            <Img
              src={line.image}
              alt={line.name}
              className="w-[75px] h-[90px] object-contain bg-surface-photo p-2 mix-blend-multiply rounded"
            />
            <Div>
              <div className="font-mono text-[9px] text-olive uppercase">
                {line.brand}
              </div>
              <Link
                href={buildRoute(AppRoutes.Product, {
                  id: line.productUuid,
                })}
                className="text-sm font-semibold text-ink hover:underline"
              >
                {line.name}
              </Link>
              <div className="text-xs font-bold mt-1 flex items-center gap-2">
                <span>{formatMoney(line.lineTotal)}</span>
                {line.qty > 1 && (
                  <span className="text-[11px] font-normal text-olive">
                    ({formatMoney(line.price)} each)
                  </span>
                )}
              </div>
              <Flex className="gap-3 mt-2.5 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    updateCartQty(line.cartItemId, line.qty - 1)
                  }
                  className="w-6 h-6 border border-border-subtle flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span>{line.qty}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateCartQty(line.cartItemId, line.qty + 1)
                  }
                  className="w-6 h-6 border border-border-subtle flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </Flex>
            </Div>
            <button
              type="button"
              aria-label={`Remove ${line.name}`}
              onClick={() => removeFromCart(line.cartItemId)}
              className="text-olive hover:text-status-error-text cursor-pointer"
            >
              <Icon icon="lucide:trash-2" width={16} height={16} />
            </button>
          </div>
        ))}
      </div>
    </Div>
  );
};

export default CartItems;
