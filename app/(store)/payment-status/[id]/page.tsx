import { Suspense } from "react";
import type { Metadata } from "next";
import PaymentStatus from "@/views/Order/PaymentStatus";

export const metadata: Metadata = {
  title: "Payment Status",
  description: "Verify your Fazli Watch House payment status.",
};

async function PaymentContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PaymentStatus orderId={decodeURIComponent(id)} />;
}

export default function PaymentStatusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-10 text-center text-xs text-olive">Checking payment...</div>}>
      <PaymentContent params={params} />
    </Suspense>
  );
}
