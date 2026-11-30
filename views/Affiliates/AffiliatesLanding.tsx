import type React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container, Eyebrow } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { AppRoutes } from "@/routes/routes";

export const AffiliatesLanding: React.FC = () => {
  return (
    <Container className="py-16">
      <div className="max-w-[640px] mx-auto bg-white border border-border-cream rounded-[5px] p-8 space-y-4">
        <Eyebrow>PARTNER PROGRAM</Eyebrow>
        <h1 className="text-3xl font-bold text-ink">Affiliate program</h1>
        <Label variant="warning">Coming soon</Label>
        <p className="text-xs text-olive leading-relaxed">
          Our affiliate partner program is launching soon.
        </p>
        <Link href={AppRoutes.Shop} className="inline-block">
          <Button size="small">Browse watches ↗</Button>
        </Link>
      </div>
    </Container>
  );
};

export default AffiliatesLanding;
