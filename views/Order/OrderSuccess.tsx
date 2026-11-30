"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container, Eyebrow, Flex } from "@/components/general/BaseComponents";
import { AppRoutes } from "@/routes/routes";

export interface OrderSuccessProps {
  orderId: string;
}

export const OrderSuccess: React.FC<OrderSuccessProps> = ({ orderId }) => {
  return (
    <Container className="py-16">
      <div className="max-w-[620px] mx-auto text-center">
        <Eyebrow className="justify-center">ORDER DETAILS</Eyebrow>
        <h1 className="text-4xl font-bold text-ink">Order {orderId}</h1>
        <p className="text-sm text-olive my-4 leading-relaxed">
          Order lookup will be available here once online orders are enabled.
        </p>
        <Flex className="justify-center gap-3 mt-6 flex-wrap">
          <Link href={AppRoutes.Shop}>
            <Button>Keep exploring ↗</Button>
          </Link>
        </Flex>
      </div>
    </Container>
  );
};

export default OrderSuccess;
