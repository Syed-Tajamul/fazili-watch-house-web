import type { Metadata } from "next";
import SignUp from "@/views/Auth/SignUp";

export const metadata: Metadata = {
  title: "Create an Account — Fazli Watch House",
  description: "Join the Fazli Time Club for bespoke servicing and priority releases.",
};

export default function RegisterPage() {
  return <SignUp />;
}
