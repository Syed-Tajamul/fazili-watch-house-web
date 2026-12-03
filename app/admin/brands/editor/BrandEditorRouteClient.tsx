"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { AppRoutes } from "@/routes/routes";
import BrandEditor from "@/views/Administration/Brands/BrandEditor";

export const BrandEditorRouteClient: React.FC<{ id?: string }> = ({ id }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawId = id ?? searchParams.get("id");
  const brandUuid =
    rawId && rawId !== "new" && rawId !== "editor" ? rawId : null;

  return (
    <BrandEditor
      isOpen
      brandUuid={brandUuid}
      onClose={() => router.push(AppRoutes.AdminBrands)}
    />
  );
};

export default BrandEditorRouteClient;
