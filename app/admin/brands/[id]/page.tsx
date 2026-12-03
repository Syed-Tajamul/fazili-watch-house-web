import { Suspense } from "react";
import type { Metadata } from "next";
import BrandEditorRouteClient from "../editor/BrandEditorRouteClient";

export const metadata: Metadata = {
  title: "Edit Brand — Store Admin",
  description: "Edit watch brand details in Fazli Watch House.",
};

export default async function AdminBrandDetailEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs text-olive">Loading brand editor...</div>
      }
    >
      <BrandEditorRouteClient id={id} />
    </Suspense>
  );
}
