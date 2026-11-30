import type { Metadata } from "next";
import AffiliatesLanding from "@/views/Affiliates/AffiliatesLanding";

export const metadata: Metadata = {
  title: "Affiliate program",
  description: "Join the Fazli Watch House partner program.",
};

export default function AffiliatesPage() {
  return <AffiliatesLanding />;
}
