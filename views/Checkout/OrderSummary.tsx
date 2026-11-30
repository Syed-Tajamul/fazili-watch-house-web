"use client";

import React from "react";
import { Div, Flex, Img } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import type { CartLineItem, CartTotals } from "@/lib/store-data";
import { formatMoney } from "@/lib/store-data";

interface OrderSummaryProps {
  cart: CartLineItem[];
  totals: CartTotals;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ cart, totals }) => {
  return (
    <aside className="bg-surface-summary p-7 rounded-[4px] h-max lg:sticky lg:top-28">
      <Flex className="justify-between mb-4">
        <h2 className="text-2xl font-bold text-ink">Order summary</h2>
        <Label variant="success">Live Cart</Label>
      </Flex>

      <div className="divide-y divide-border-subtle mb-4">
        {cart.map((line) => (
          <Flex key={line.cartItemId} className="gap-3 py-3">
            <Img
              src={line.image}
              alt={line.name}
              className="w-12 h-14 object-contain bg-surface-photo p-1 mix-blend-multiply rounded"
            />
            <Div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate">
                {line.name}
              </div>
              <div className="text-[11px] text-olive">Qty {line.qty}</div>
            </Div>
            <div className="text-xs font-bold">
              {formatMoney(line.lineTotal)}
            </div>
          </Flex>
        ))}
      </div>

      <div className="space-y-2 text-xs">
        <Flex className="justify-between">
          <span className="text-olive">Subtotal</span>
          <span>{formatMoney(totals.subtotal)}</span>
        </Flex>
        <Flex className="justify-between">
          <span className="text-olive">Shipping</span>
          <span>
            {totals.shipping === 0 ? "Free" : formatMoney(totals.shipping)}
          </span>
        </Flex>
        <Flex className="justify-between border-t border-border-strong pt-4 text-lg font-bold">
          <span>Total</span>
          <span>{formatMoney(totals.total)}</span>
        </Flex>
      </div>
    </aside>
  );
};

export default OrderSummary;
