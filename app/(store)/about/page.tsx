import type { Metadata } from "next";
import Policy from "@/views/Policy/Policy";

export const metadata: Metadata = {
  title: "Our story",
  description: "Learn about Fazli Watch House.",
};

export default function AboutPage() {
  return <Policy kind="about" />;
}
