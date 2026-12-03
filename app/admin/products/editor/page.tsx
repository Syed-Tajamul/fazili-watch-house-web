import { Suspense } from "react";
import type { Metadata } from "next";
import ProductEditorRouteClient from "./ProductEditorRouteClient";

export const metadata: Metadata = {
  title: "Watch Editor — Store Admin",
  description: "Create or edit a timepiece in Fazli Watch House.",
};

export default function AdminProductEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs text-olive">Loading watch editor...</div>
      }
    >
      <ProductEditorRouteClient />
    </Suspense>
  );
}
