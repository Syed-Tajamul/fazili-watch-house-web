import { Suspense } from "react";
import type { Metadata } from "next";

import ProductDetails from "@/views/Product/ProductDetails";

export const metadata: Metadata = {
  title: "Watch Details",
  description: "View timepiece specifications, pricing, and reviews.",
};

async function ProductContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductDetails productUuid={decodeURIComponent(id)} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center text-xs text-olive">
          Loading watch...
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
