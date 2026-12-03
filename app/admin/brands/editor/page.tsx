import { Suspense } from "react";
import type { Metadata } from "next";
import BrandEditorRouteClient from "./BrandEditorRouteClient";

export const metadata: Metadata = {
  title: "Brand Editor — Store Admin",
  description: "Create or edit a watch brand in Fazli Watch House.",
};

export default function AdminBrandEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs text-olive">Loading brand editor...</div>
      }
    >
      <BrandEditorRouteClient />
    </Suspense>
  );
}
