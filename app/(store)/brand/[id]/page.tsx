import { Suspense } from "react";
import type { Metadata } from "next";

import BrandDetails from "@/views/Brand/BrandDetails";

export const metadata: Metadata = {
  title: "Brand Collection",
  description: "Explore watch brand collections at Fazli Watch House.",
};

async function BrandContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BrandDetails brandUuid={decodeURIComponent(id)} />;
}

export default function BrandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center text-xs text-olive">
          Loading brand...
        </div>
      }
    >
      <BrandContent params={params} />
    </Suspense>
  );
}
