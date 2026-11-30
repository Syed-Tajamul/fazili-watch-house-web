import type { Metadata } from "next";
import SignIn from "@/views/Auth/SignIn";

export const metadata: Metadata = {
  title: "Secure Sign In — Fazli Watch House",
  description: "Sign in to track orders, servicing and your watch wishlist.",
};

export default function LoginPage() {
  return <SignIn />;
}
