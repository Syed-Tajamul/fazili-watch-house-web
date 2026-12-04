"use client";

import React from "react";
import Link from "next/link";

import { OrderQuery, PaymentQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { loadRazorpayScript } from "@/lib/razorpay";
import { formatMoney } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";

export interface OrderSuccessProps {
  orderId: string;
}

export const OrderSuccess: React.FC<OrderSuccessProps> = ({ orderId }) => {
  const { authUser, showToast } = useStore();
  const { data: orderRes, isLoading, error, refetch } =
    OrderQuery.useQueryGetMyOrderById(orderId);
  const createPaymentMut = PaymentQuery.useMutationCreatePayment();
  const verifyPaymentMut = PaymentQuery.useMutationVerifyPayment();
  const [isPaying, setIsPaying] = React.useState(false);

  const order = orderRes?.data?.order ?? null;

  const handleRetryPayment = async () => {
    if (!order || isPaying) return;
    setIsPaying(true);
    try {
      const paymentRes = await createPaymentMut.mutateAsync({
        orderId: order.id,
        idempotencyKey: `pay_${order.uuid || order.id}`,
      });
      const { razorpay } = paymentRes.data;
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error("Could not load Razorpay Checkout.");
      }

      const rzp = new window.Razorpay({
        key: razorpay.keyId,
        amount: razorpay.amount,
        currency: razorpay.currency,
        name: "Fazli Watch House",
        description: `Order ${order.orderNumber}`,
        order_id: razorpay.orderId,
        prefill: {
          name: order.shippingFullName,
          email: authUser?.email,
          contact: order.shippingPhone,
        },
        theme: { color: "#1c1f13" },
        modal: {
          ondismiss: () => {
            setIsPaying(false);
          },
        },
        handler: async (response) => {
          try {
            await verifyPaymentMut.mutateAsync({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            showToast("Payment verified! Order confirmed.");
            await refetch();
          } catch (err) {
            showToast(
              (err as { message?: string })?.message ||
              "Payment verification failed."
            );
          } finally {
            setIsPaying(false);
          }
        },
      });
      rzp.on("payment.failed", (resp) => {
        setIsPaying(false);
        showToast(resp?.error?.description || "Payment failed.");
      });
      rzp.open();
    } catch (err) {
      setIsPaying(false);
      showToast(
        (err as { message?: string })?.message || "Could not initiate payment."
      );
    }
  };

  if (isLoading) {
    return (
      <Container className="py-16 text-center text-xs text-olive">
        Loading order details...
      </Container>
    );
  }

  if (error || !order) {
    return (
      <Container className="py-16">
        <div className="max-w-[620px] mx-auto text-center">
          <Eyebrow className="justify-center">ORDER DETAILS</Eyebrow>
          <h1 className="text-4xl font-bold text-ink">Order {orderId}</h1>
          <p className="text-sm text-olive my-4 leading-relaxed">
            {(error as { message?: string })?.message ||
              "We could not find this order in your account."}
          </p>
          <Flex className="justify-center gap-3 mt-6 flex-wrap">
            <Link href={AppRoutes.Shop}>
              <Button>Keep exploring ↗</Button>
            </Link>
          </Flex>
        </div>
      </Container>
    );
  }

  const paymentBadgeVariant =
    order.paymentStatus === "paid"
      ? "success"
      : order.paymentStatus === "failed"
        ? "error"
        : "warning";

  return (
    <Container className="py-14">
      <div className="max-w-[760px] mx-auto space-y-6">
        <Div className="text-center">
          <Eyebrow className="justify-center">
            {order.paymentStatus === "paid" ? "ORDER CONFIRMED" : "ORDER SUMMARY"}
          </Eyebrow>
          <h1 className="text-4xl font-bold text-ink">
            {order.paymentStatus === "paid"
              ? "Thank you for your order."
              : `Order ${order.orderNumber}`}
          </h1>
          <p className="text-sm text-olive mt-2">
            Order reference:{" "}
            <strong className="text-ink">{order.orderNumber}</strong>
          </p>
        </Div>

        <div className="bg-white border border-border-cream rounded-[5px] p-6 space-y-5">
          <Flex className="justify-between flex-wrap gap-3 border-b border-border-cream pb-4">
            <div className="space-y-1">
              <div className="text-[11px] font-mono uppercase text-olive">
                Order Status
              </div>
              <div className="text-sm font-bold text-ink capitalize">
                {order.orderStatus}
              </div>
            </div>
            <div className="space-y-1 text-right">
              <div className="text-[11px] font-mono uppercase text-olive">
                Payment
              </div>
              <Label variant={paymentBadgeVariant}>
                {order.paymentStatus.toUpperCase()}
              </Label>
            </div>
          </Flex>

          <div className="divide-y divide-border-cream">
            {order.items.map((item) => (
              <Flex key={item.id} className="justify-between py-3 text-xs">
                <div>
                  <div className="font-semibold text-ink">
                    {item.productTitle}
                  </div>
                  <div className="text-olive">
                    {formatMoney(item.unitPrice)} × {item.quantity}
                  </div>
                </div>
                <div className="font-bold text-ink">
                  {formatMoney(item.totalPrice)}
                </div>
              </Flex>
            ))}
          </div>

          <div className="border-t border-border-cream pt-4 space-y-2 text-xs">
            <Flex className="justify-between">
              <span className="text-olive">Subtotal</span>
              <span>{formatMoney(order.subtotal)}</span>
            </Flex>
            {order.discountAmount > 0 && (
              <Flex className="justify-between text-status-success-text">
                <span>Discount</span>
                <span>-{formatMoney(order.discountAmount)}</span>
              </Flex>
            )}
            <Flex className="justify-between">
              <span className="text-olive">Delivery charges</span>
              <span>
                {order.shippingAmount === 0
                  ? "Free"
                  : formatMoney(order.shippingAmount)}
              </span>
            </Flex>
            <Flex className="justify-between border-t border-border-strong pt-3 text-base font-bold">
              <span>Total</span>
              <span>{formatMoney(order.totalAmount)}</span>
            </Flex>
          </div>

          <div className="border-t border-border-cream pt-4 text-xs text-olive">
            <div className="font-semibold text-ink mb-1">Delivery address</div>
            <div>
              {order.shippingFullName} · {order.shippingPhone}
            </div>
            <div>{order.shippingAddress}</div>
          </div>

          <Flex className="justify-between flex-wrap gap-3 pt-2">
            <Flex className="gap-3 flex-wrap">
              <Link href={AppRoutes.Shop}>
                <Button variant="outline" size="small">
                  Keep exploring ↗
                </Button>
              </Link>
              <Link
                href={buildRoute(AppRoutes.PaymentStatus, {
                  id: order.uuid || order.id,
                })}
              >
                <Button variant="outline" size="small">
                  Payment details
                </Button>
              </Link>
            </Flex>

            {(order.paymentStatus === "pending" ||
              order.paymentStatus === "failed") &&
              order.orderStatus !== "cancelled" && (
                <Button
                  variant="lime"
                  size="small"
                  loading={isPaying}
                  onClick={handleRetryPayment}
                >
                  Complete Payment ↗
                </Button>
              )}
          </Flex>
        </div>
      </div>
    </Container>
  );
};

export default OrderSuccess;
