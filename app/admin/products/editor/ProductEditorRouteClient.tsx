"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { BrandQuery, CategoryQuery } from "@/apiService";
import { AppRoutes } from "@/routes/routes";
import ProductEditor from "@/views/Administration/Products/ProductEditor";

export const ProductEditorRouteClient: React.FC<{ id?: string }> = ({ id }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawId = id ?? searchParams.get("id");
  const productUuid =
    rawId && rawId !== "new" && rawId !== "editor" ? rawId : null;

  const { data: adminBrandsRes } = BrandQuery.useQueryGetAdminBrands({
    limit: 100,
  });
  const { data: adminCategoriesRes } = CategoryQuery.useQueryGetAdminCategories({
    limit: 100,
  });

  return (
    <ProductEditor
      isOpen
      productUuid={productUuid}
      brands={adminBrandsRes?.data?.brands ?? []}
      categories={adminCategoriesRes?.data?.categories ?? []}
      onClose={() => router.push(AppRoutes.AdminProducts)}
    />
  );
};

export default ProductEditorRouteClient;
