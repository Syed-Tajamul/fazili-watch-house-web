import type { Metadata } from "next";
import TrackOrder from "@/views/Order/TrackOrder";

export const metadata: Metadata = {
  title: "Track Order",
  description: "Track your Fazli Watch House order delivery progress.",
};

export default function TrackPage() {
  return <TrackOrder />;
}
