import type { Metadata } from "next";
import Policy from "@/views/Policy/Policy";

export const metadata: Metadata = {
  title: "Contact the store",
  description: "Get in touch with Fazli Watch House.",
};

export default function ContactPage() {
  return <Policy kind="contact" />;
}
