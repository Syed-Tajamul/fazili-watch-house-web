import { Suspense } from "react";
import type { Metadata } from "next";
import AffiliateDashboard from "@/views/Affiliates/AffiliateDashboard";

export const metadata: Metadata = {
  title: "Partner dashboard",
  description: "Track referrals, sales, and commissions.",
};

async function PartnerContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AffiliateDashboard partnerId={decodeURIComponent(id)} />;
}

export default function AffiliateDashboardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-10 text-center text-xs text-olive">Loading partner dashboard...</div>}>
      <PartnerContent params={params} />
    </Suspense>
  );
}
