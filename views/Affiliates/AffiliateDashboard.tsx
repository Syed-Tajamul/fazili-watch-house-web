import type React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container, Eyebrow } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { AppRoutes } from "@/routes/routes";

export interface AffiliateDashboardProps {
  partnerId: string;
}

export const AffiliateDashboard: React.FC<AffiliateDashboardProps> = ({
  partnerId,
}) => {
  return (
    <Container className="py-16">
      <div className="max-w-[640px] mx-auto bg-white border border-border-cream rounded-[5px] p-8 space-y-4">
        <Eyebrow>PARTNER DASHBOARD</Eyebrow>
        <h1 className="text-3xl font-bold text-ink">Partner {partnerId}</h1>
        <Label variant="warning">Coming soon</Label>
        <p className="text-xs text-olive leading-relaxed">
          Partner metrics and commission tracking will appear here once the
          affiliate portal launches.
        </p>
        <Link href={AppRoutes.Affiliates} className="inline-block">
          <Button size="small">Back</Button>
        </Link>
      </div>
    </Container>
  );
};

export default AffiliateDashboard;
