import { Suspense } from "react";
import type { Metadata } from "next";
import Administration from "@/views/Administration/Administration";

export const metadata: Metadata = {
  title: "Store admin",
  description: "Fazli Watch House store administration.",
};

async function AdminTabContent({
  params,
}: {
  params: Promise<{ tab: string }>;
}) {
  const { tab } = await params;
  return <Administration tab={tab} />;
}

export default function AdminTabPage({
  params,
}: {
  params: Promise<{ tab: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-olive">Loading admin...</div>}>
      <AdminTabContent params={params} />
    </Suspense>
  );
}
