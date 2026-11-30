import type { Metadata } from "next";
import Policy from "@/views/Policy/Policy";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy and data choices at Fazli Watch House.",
};

export default function PrivacyPage() {
  return <Policy kind="privacy" />;
}
