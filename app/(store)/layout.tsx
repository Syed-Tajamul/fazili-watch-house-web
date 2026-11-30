import type React from "react";
import MasterLayout from "@/layouts/MasterLayout";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MasterLayout>{children}</MasterLayout>;
}
