import type { Metadata } from "next";
import Compare from "@/views/Compare/Compare";

export const metadata: Metadata = {
  title: "Compare watches",
  description: "Compare up to three watches side by side.",
};

export default function ComparePage() {
  return <Compare />;
}
