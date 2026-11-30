import type { Metadata } from "next";
import Cart from "@/views/Cart/Cart";

export const metadata: Metadata = {
  title: "Shopping bag",
  description: "Review your selected watches before checkout.",
};

export default function CartPage() {
  return <Cart />;
}
