import type { Metadata } from "next";
import Administration from "@/views/Administration/Administration";

export const metadata: Metadata = {
  title: "Store admin",
  description: "Fazli Watch House store control and administration.",
};

export default function AdminIndexPage() {
  return <Administration tab="overview" />;
}
