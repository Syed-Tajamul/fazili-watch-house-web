"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { CategoryQuery } from "@/apiService";
import { AppRoutes } from "@/routes/routes";
import CategoryEditor from "@/views/Administration/Categories/CategoryEditor";

export const CategoryEditorRouteClient: React.FC<{ id?: string }> = ({
  id,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawId = id ?? searchParams.get("id");
  const categoryUuid =
    rawId && rawId !== "new" && rawId !== "editor" ? rawId : null;

  const { data: adminCategoriesRes } = CategoryQuery.useQueryGetAdminCategories({
    limit: 100,
  });

  return (
    <CategoryEditor
      isOpen
      categoryUuid={categoryUuid}
      categories={adminCategoriesRes?.data?.categories ?? []}
      onClose={() => router.push(AppRoutes.AdminCategories)}
    />
  );
};

export default CategoryEditorRouteClient;
