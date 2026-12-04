"use client";

import React from "react";
import Button from "@/components/buttons/Button";
import { Div, Flex, Img } from "@/components/general/BaseComponents";
import Input from "@/components/Inputs/Input";
import Label from "@/components/Labels/Labels";
import type { ICheckoutPreview } from "@/apiService/checkout/checkoutTypes";
import type { IOrder } from "@/apiService/order/orderTypes";
import { formatMoney } from "@/lib/store-data";
import type { CartLine } from "@/providers/StoreProvider";

interface OrderSummaryProps {
  cart: CartLine[];
  preview?: ICheckoutPreview | null;
  createdOrder?: IOrder | null;
  isLoadingPreview?: boolean;
  previewError?: string | null;
  appliedCoupon: string;
  onApplyCoupon: (code: string) => void;
  onRemoveCoupon: () => void;
  couponDisabled?: boolean;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  cart,
  preview,
  createdOrder,
  isLoadingPreview = false,
  previewError = null,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  couponDisabled = false,
}) => {
  const [couponInput, setCouponInput] = React.useState(appliedCoupon);

  const imageByProductId = React.useMemo(() => {
    const map = new Map<number, string>();
    cart.forEach((line) => map.set(line.productId, line.image));
    return map;
  }, [cart]);

  const displayItems = React.useMemo(() => {
    if (createdOrder) {
      return createdOrder.items.map((item) => ({
        key: `order-item-${item.id}`,
        name: item.productTitle,
        qty: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.totalPrice,
        image: imageByProductId.get(item.productId) || "/assets/favicon.svg",
      }));
    }

    if (preview?.items?.length) {
      return preview.items.map((item) => ({
        key: `preview-item-${item.productId}`,
        name: item.productName || item.product_name,
        qty: item.quantity,
        unitPrice: item.unitPrice ?? item.unit_price,
        lineTotal: item.total,
        image: imageByProductId.get(item.productId) || "/assets/favicon.svg",
      }));
    }

    return cart.map((line) => ({
      key: `cart-item-${line.cartItemId}`,
      name: line.name,
      qty: line.qty,
      unitPrice: line.price,
      lineTotal: line.lineTotal,
      image: line.image,
    }));
  }, [createdOrder, preview, cart, imageByProductId]);

  const subtotal = createdOrder
    ? createdOrder.subtotal
    : (preview?.subtotal ??
      cart.reduce((sum, item) => sum + item.lineTotal, 0));
  const discount = createdOrder
    ? createdOrder.discountAmount
    : (preview?.discount ?? 0);
  const shipping = createdOrder
    ? createdOrder.shippingAmount
    : (preview?.shipping ?? 0);
  const gstIncluded = createdOrder
    ? createdOrder.taxAmount
    : (preview?.gstIncluded ?? preview?.taxAmount ?? 0);
  const gstRate = preview?.gstRate ?? null;
  const total = createdOrder
    ? createdOrder.totalAmount
    : (preview?.total ?? subtotal + shipping - discount);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = couponInput.trim();
    if (!trimmed) return;
    onApplyCoupon(trimmed);
  };

  return (
    <aside className="bg-surface-summary p-7 rounded-[4px] h-max lg:sticky lg:top-28">
      <Flex className="justify-between mb-4">
        <h2 className="text-2xl font-bold text-ink">Order summary</h2>
        <Label variant={createdOrder ? "neutral" : "success"}>
          {createdOrder ? createdOrder.orderNumber : "Verified Total"}
        </Label>
      </Flex>

      <div className="divide-y divide-border-subtle mb-4">
        {displayItems.map((item) => (
          <Flex key={item.key} className="gap-3 py-3">
            <Img
              src={item.image}
              alt={item.name}
              className="w-12 h-14 object-contain bg-surface-photo p-1 mix-blend-multiply rounded"
            />
            <Div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate">{item.name}</div>
              <div className="text-[11px] text-olive">
                {formatMoney(item.unitPrice)} × {item.qty}
              </div>
            </Div>
            <div className="text-xs font-bold">{formatMoney(item.lineTotal)}</div>
          </Flex>
        ))}
      </div>

      {!createdOrder && (
        <form onSubmit={handleCouponSubmit} className="mb-4">
          <div className="flex gap-2 items-start">
            <div className="flex-1">
              <Input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Promo / coupon code"
                disabled={couponDisabled}
                className="mb-0"
              />
            </div>
            {appliedCoupon ? (
              <Button
                type="button"
                variant="outline"
                size="small"
                disabled={couponDisabled}
                onClick={() => {
                  setCouponInput("");
                  onRemoveCoupon();
                }}
                className="h-[42px]"
              >
                Remove
              </Button>
            ) : (
              <Button
                type="submit"
                variant="outline"
                size="small"
                disabled={couponDisabled || !couponInput.trim()}
                className="h-[42px]"
              >
                Apply
              </Button>
            )}
          </div>
          {preview?.coupon && (
            <div className="mt-1.5 text-[11px] text-status-success-text">
              Coupon <strong>{preview.coupon.code}</strong> applied (-
              {formatMoney(preview.coupon.discountAmount)})
            </div>
          )}
        </form>
      )}

      {previewError && (
        <div className="mb-4 rounded-[3px] bg-status-error-bg px-3 py-2 text-[11px] text-status-error-text">
          {previewError}
        </div>
      )}

      <div className="space-y-2 text-xs">
        <Flex className="justify-between">
          <span className="text-olive">Subtotal</span>
          <span>
            {isLoadingPreview ? "Calculating..." : formatMoney(subtotal)}
          </span>
        </Flex>
        {discount > 0 && (
          <Flex className="justify-between text-status-success-text">
            <span>Discount</span>
            <span>-{formatMoney(discount)}</span>
          </Flex>
        )}
        <Flex className="justify-between">
          <span className="text-olive">Delivery charges</span>
          <span>
            {isLoadingPreview
              ? "..."
              : shipping === 0
                ? "Free"
                : formatMoney(shipping)}
          </span>
        </Flex>
        {gstIncluded > 0 && (
          <Flex className="justify-between">
            <span className="text-olive">
              {gstRate != null ? `Included GST (${gstRate}%)` : "Included GST"}
            </span>
            <span>{formatMoney(gstIncluded)}</span>
          </Flex>
        )}
        <Flex className="justify-between border-t border-border-strong pt-4 text-lg font-bold">
          <span>Total payable</span>
          <span>
            {isLoadingPreview ? "Calculating..." : formatMoney(total)}
          </span>
        </Flex>
      </div>
    </aside>
  );
};

export default OrderSummary;
