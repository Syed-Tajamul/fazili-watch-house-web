import { Suspense } from "react";
import type { Metadata } from "next";
import OrderSuccess from "@/views/Order/OrderSuccess";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your Fazli Watch House order confirmation.",
};

async function OrderContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderSuccess orderId={decodeURIComponent(id)} />;
}

export default function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-10 text-center text-xs text-olive">Loading order...</div>}>
      <OrderContent params={params} />
    </Suspense>
  );
}
