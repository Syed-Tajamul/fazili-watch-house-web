import type { Metadata } from "next";
import Account from "@/views/Account/Account";

export const metadata: Metadata = {
  title: "Your account & rewards",
  description: "Fazli Time Club loyalty points and history.",
};

export default function RewardsPage() {
  return <Account />;
}
