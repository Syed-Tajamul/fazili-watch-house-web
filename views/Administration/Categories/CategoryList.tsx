"use client";

import React from "react";

import { CategoryQuery } from "@/apiService";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import Table from "@/components/table/Table";
import CategoryEditor from "./CategoryEditor";

interface CategoryListProps {
  categories: IBackendCategory[];
}

export const CategoryList: React.FC<CategoryListProps> = ({ categories }) => {
  const deleteCategoryMut = CategoryQuery.useMutationDestroyCategory();

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6 space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold">Categories ({categories.length})</h2>
      </div>

      <CategoryEditor />

      <Table
        header={[
          { key: "name", title: "Category" },
          { key: "slug", title: "Slug" },
          { key: "action", title: "Action" },
        ]}
        data={categories.map((c) => ({
          name: c.name,
          slug: <span className="font-mono text-[11px]">{c.slug}</span>,
          action: (
            <button
              type="button"
              onClick={() => deleteCategoryMut.mutate(c.uuid)}
              className="text-xs text-status-error-text underline cursor-pointer"
            >
              Delete
            </button>
          ),
        }))}
      />
    </div>
  );
};

export default CategoryList;
