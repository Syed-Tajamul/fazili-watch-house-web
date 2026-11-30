import type { Metadata } from "next";
import Checkout from "@/views/Checkout/Checkout";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your watch order at Fazli Watch House.",
};

export default function CheckoutPage() {
  return <Checkout />;
}
