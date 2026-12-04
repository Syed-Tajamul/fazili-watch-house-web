"use client";

import React from "react";
import Link from "next/link";

import { OrderQuery, PaymentQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import { Container, Eyebrow, Flex } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { formatMoney } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";

export interface PaymentStatusProps {
  orderId: string;
}

export const PaymentStatus: React.FC<PaymentStatusProps> = ({ orderId }) => {
  const { data: orderRes, isLoading: isLoadingOrder } =
    OrderQuery.useQueryGetMyOrderById(orderId);
  const order = orderRes?.data?.order ?? null;

  const { data: paymentsRes, isLoading: isLoadingPayments } =
    PaymentQuery.useQueryGetOrderPayments(order?.id ?? "");
  const payments = paymentsRes?.data?.payments ?? [];

  if (isLoadingOrder) {
    return (
      <Container className="py-16 text-center text-xs text-olive">
        Checking payment status...
      </Container>
    );
  }

  if (!order) {
    return (
      <Container className="py-16">
        <div className="max-w-[560px] mx-auto bg-white border border-border-cream rounded-[5px] p-8">
          <Eyebrow>PAYMENT STATUS</Eyebrow>
          <h1 className="text-3xl font-bold text-ink mb-3">Order {orderId}</h1>
          <Label variant="warning">Not found</Label>
          <p className="text-xs text-olive my-4 leading-relaxed">
            Unable to locate payment details for this order.
          </p>
          <Link href={AppRoutes.Shop}>
            <Button size="small">Back to watches ↗</Button>
          </Link>
        </div>
      </Container>
    );
  }

  const badgeVariant =
    order.paymentStatus === "paid"
      ? "success"
      : order.paymentStatus === "failed"
        ? "error"
        : "warning";

  return (
    <Container className="py-16">
      <div className="max-w-[600px] mx-auto bg-white border border-border-cream rounded-[5px] p-8 space-y-5">
        <Flex className="justify-between flex-wrap gap-2">
          <div>
            <Eyebrow>PAYMENT STATUS</Eyebrow>
            <h1 className="text-3xl font-bold text-ink">{order.orderNumber}</h1>
          </div>
          <Label variant={badgeVariant}>
            {order.paymentStatus.toUpperCase()}
          </Label>
        </Flex>

        <div className="text-xs text-olive space-y-1">
          <div>
            Amount payable:{" "}
            <strong className="text-ink">
              {formatMoney(order.totalAmount)}
            </strong>
          </div>
          <div>
            Method:{" "}
            <strong className="text-ink uppercase">{order.paymentMethod}</strong>
          </div>
        </div>

        {isLoadingPayments ? (
          <div className="text-xs text-olive">Loading payment attempts...</div>
        ) : payments.length > 0 ? (
          <div className="divide-y divide-border-cream border-t border-border-cream pt-2">
            {payments.map((p) => (
              <div key={p.id} className="py-3 text-xs space-y-1">
                <Flex className="justify-between">
                  <span className="font-semibold text-ink capitalize">
                    {p.paymentGateway} · {p.status}
                  </span>
                  <span className="font-bold">{formatMoney(p.amount)}</span>
                </Flex>
                {p.transactionId && (
                  <div className="text-[11px] text-olive font-mono">
                    Payment ID: {p.transactionId}
                  </div>
                )}
                {p.failureReason && (
                  <div className="text-[11px] text-status-error-text">
                    {p.failureReason}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : null}

        <Flex className="gap-3 flex-wrap pt-2">
          <Link
            href={buildRoute(AppRoutes.Order, { id: order.uuid || order.id })}
          >
            <Button variant="lime" size="small">
              View order details ↗
            </Button>
          </Link>
          <Link href={AppRoutes.Shop}>
            <Button variant="outline" size="small">
              Back to watches
            </Button>
          </Link>
        </Flex>
      </div>
    </Container>
  );
};

export default PaymentStatus;
