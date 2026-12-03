"use client";

import React from "react";
import { useRouter } from "next/navigation";

import { CategoryQuery } from "@/apiService";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import Button from "@/components/buttons/Button";
import { Div, Flex } from "@/components/general/BaseComponents";
import SearchInput from "@/components/Inputs/SearchInput";
import Label from "@/components/Labels/Labels";
import Pagination, { usePagination } from "@/components/table/Pagination";
import Table from "@/components/table/Table";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";
import CategoryEditor from "./CategoryEditor";

interface CategoryListProps {
  categories: IBackendCategory[];
  onOpenEditor?: (categoryUuid?: string | null) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  onOpenEditor,
}) => {
  const router = useRouter();
  const { showToast } = useStore();
  const deleteCategoryMut = CategoryQuery.useMutationDestroyCategory();
  const [search, setSearch] = React.useState("");
  const [localEditor, setLocalEditor] = React.useState<{
    open: boolean;
    categoryUuid: string | null;
  }>({ open: false, categoryUuid: null });

  const openEditor = (uuid: string | null = null) => {
    if (onOpenEditor) {
      onOpenEditor(uuid);
    } else if (uuid) {
      router.push(
        `${AppRoutes.AdminCategories}/${encodeURIComponent(uuid)}`
      );
    } else {
      router.push(AppRoutes.AdminCategoryEditor);
    }
  };

  const categoryNameByUuid = new Map(categories.map((c) => [c.uuid, c.name]));

  const filteredCategories = React.useMemo(
    () =>
      categories.filter((c) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q)
        );
      }),
    [categories, search]
  );

  const {
    page,
    setPage,
    resetPage,
    totalPages,
    totalItems,
    pageSize,
    paginatedItems,
  } = usePagination(filteredCategories, 10);

  if (localEditor.open) {
    return (
      <CategoryEditor
        isOpen
        categoryUuid={localEditor.categoryUuid}
        categories={categories}
        onClose={() => setLocalEditor({ open: false, categoryUuid: null })}
      />
    );
  }

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <Flex className="justify-between gap-4 mb-5 flex-wrap items-center">
        <SearchInput
          placeholder="Filter categories by name or slug..."
          onSearch={(val) => {
            setSearch(val);
            resetPage();
          }}
        />
        <Flex className="gap-3 items-center">
          <span className="text-xs text-olive">
            {filteredCategories.length} categories
          </span>
          <Button size="small" onClick={() => openEditor(null)}>
            + Add Category
          </Button>
        </Flex>
      </Flex>

      <Table
        header={[
          { key: "category", title: "Category" },
          { key: "slug", title: "Slug" },
          { key: "parent", title: "Parent" },
          { key: "status", title: "Status" },
          { key: "actions", title: "Actions" },
        ]}
        data={paginatedItems.map((c) => {
          const isActive = c.is_active ?? c.isActive ?? true;
          const metaDesc =
            c.meta && typeof c.meta.description === "string"
              ? c.meta.description
              : c.description;
          const parentName = c.parent_uuid
            ? categoryNameByUuid.get(c.parent_uuid) || "Sub-category"
            : "Root";

          return {
            category: (
              <Div>
                <strong className="block text-xs">{c.name}</strong>
                {metaDesc && (
                  <small className="text-[10px] text-olive line-clamp-1 max-w-[260px]">
                    {metaDesc}
                  </small>
                )}
              </Div>
            ),
            slug: <span className="font-mono text-[11px]">{c.slug}</span>,
            parent: (
              <span className="text-[11px] text-olive">{parentName}</span>
            ),
            status: (
              <Label variant={isActive ? "success" : "neutral"}>
                {isActive ? "Active" : "Draft"}
              </Label>
            ),
            actions: (
              <Flex className="gap-3">
                <button
                  type="button"
                  onClick={() => openEditor(c.uuid)}
                  className="text-xs font-semibold text-ink underline cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await deleteCategoryMut.mutateAsync(c.uuid);
                      showToast(`Deleted ${c.name}.`);
                    } catch (err) {
                      showToast(
                        (err as { message?: string })?.message ||
                          "Could not delete category."
                      );
                    }
                  }}
                  className="text-xs text-status-error-text underline cursor-pointer"
                >
                  Delete
                </button>
              </Flex>
            ),
          };
        })}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={setPage}
      />
    </div>
  );
};

export default CategoryList;
