"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container, Eyebrow } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { AppRoutes } from "@/routes/routes";

export interface PaymentStatusProps {
  orderId: string;
}

export const PaymentStatus: React.FC<PaymentStatusProps> = ({ orderId }) => {
  return (
    <Container className="py-16">
      <div className="max-w-[560px] mx-auto bg-white border border-border-cream rounded-[5px] p-8">
        <Eyebrow>PAYMENT STATUS</Eyebrow>
        <h1 className="text-3xl font-bold text-ink mb-3">Order {orderId}</h1>
        <Label variant="warning">Coming soon</Label>
        <p className="text-xs text-olive my-4 leading-relaxed">
          Online payment verification will be available here once payments are
          enabled.
        </p>
        <Link href={AppRoutes.Shop}>
          <Button size="small">Back to watches ↗</Button>
        </Link>
      </div>
    </Container>
  );
};

export default PaymentStatus;
