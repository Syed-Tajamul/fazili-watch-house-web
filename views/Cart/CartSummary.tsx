"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Div, Flex } from "@/components/general/BaseComponents";
import type { CartTotals } from "@/lib/store-data";
import { formatMoney } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";

interface CartSummaryProps {
  totals: CartTotals;
}

export const CartSummary: React.FC<CartSummaryProps> = ({ totals }) => {
  return (
    <Div className="bg-surface-summary p-7 rounded-[4px] h-max">
      <h2 className="text-2xl font-bold text-ink mb-4">Order summary</h2>
      <div className="space-y-2.5 text-xs">
        <Flex className="justify-between">
          <span className="text-olive">Subtotal</span>
          <span>{formatMoney(totals.subtotal)}</span>
        </Flex>
        {totals.savings > 0 && (
          <Flex className="justify-between text-olive-dark">
            <span>Savings</span>
            <span>-{formatMoney(totals.savings)}</span>
          </Flex>
        )}
        <Flex className="justify-between">
          <span className="text-olive">Shipping</span>
          <span>
            {totals.shipping === 0
              ? "Free"
              : formatMoney(totals.shipping)}
          </span>
        </Flex>
        <Flex className="justify-between">
          <span className="text-olive">
            {totals.gstRate != null
              ? `Included GST (${totals.gstRate}%)`
              : "Included GST"}
          </span>
          <span>{formatMoney(totals.gstIncluded)}</span>
        </Flex>
        <Flex className="justify-between border-t border-border-strong pt-4 text-lg font-bold">
          <span>Total</span>
          <span>{formatMoney(totals.total)}</span>
        </Flex>
      </div>
      <Link href={AppRoutes.Checkout} className="block mt-6">
        <Button variant="lime" width="full">
          Proceed to checkout ↗
        </Button>
      </Link>
    </Div>
  );
};

export default CartSummary;
