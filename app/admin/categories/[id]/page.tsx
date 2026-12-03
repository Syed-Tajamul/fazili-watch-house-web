import { Suspense } from "react";
import type { Metadata } from "next";
import CategoryEditorRouteClient from "../editor/CategoryEditorRouteClient";

export const metadata: Metadata = {
  title: "Edit Category — Store Admin",
  description: "Edit watch category details in Fazli Watch House.",
};

export default async function AdminCategoryDetailEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs text-olive">Loading category editor...</div>
      }
    >
      <CategoryEditorRouteClient id={id} />
    </Suspense>
  );
}
