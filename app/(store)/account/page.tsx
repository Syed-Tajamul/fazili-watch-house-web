import type { Metadata } from "next";
import Account from "@/views/Account/Account";

export const metadata: Metadata = {
  title: "Your account & rewards",
  description: "Manage your Fazli Time Club account and reward points.",
};

export default function AccountPage() {
  return <Account />;
}
