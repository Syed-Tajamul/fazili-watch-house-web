import type { Metadata } from "next";
import Policy from "@/views/Policy/Policy";

export const metadata: Metadata = {
  title: "Returns & care",
  description: "Watch care and return policy at Fazli Watch House.",
};

export default function ReturnsPage() {
  return <Policy kind="returns" />;
}
