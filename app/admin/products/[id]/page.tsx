import { Suspense } from "react";
import type { Metadata } from "next";
import ProductEditorRouteClient from "../editor/ProductEditorRouteClient";

export const metadata: Metadata = {
  title: "Edit Watch — Store Admin",
  description: "Edit watch details in Fazli Watch House.",
};

export default async function AdminProductDetailEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs text-olive">Loading watch editor...</div>
      }
    >
      <ProductEditorRouteClient id={id} />
    </Suspense>
  );
}
