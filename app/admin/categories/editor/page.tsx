import { Suspense } from "react";
import type { Metadata } from "next";
import CategoryEditorRouteClient from "./CategoryEditorRouteClient";

export const metadata: Metadata = {
  title: "Category Editor — Store Admin",
  description: "Create or edit a watch category in Fazli Watch House.",
};

export default function AdminCategoryEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs text-olive">Loading category editor...</div>
      }
    >
      <CategoryEditorRouteClient />
    </Suspense>
  );
}
