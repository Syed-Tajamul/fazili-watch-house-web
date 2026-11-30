import type { Metadata } from "next";
import Policy from "@/views/Policy/Policy";

export const metadata: Metadata = {
  title: "Shopping & delivery",
  description: "Shipping thresholds, delivery details, and shopping help.",
};

export default function HelpPage() {
  return <Policy kind="help" />;
}
