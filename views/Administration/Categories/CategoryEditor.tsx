"use client";

import React from "react";

import { CategoryQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import Input from "@/components/Inputs/Input";
import { useStore } from "@/providers/StoreProvider";

export const CategoryEditor: React.FC = () => {
  const { showToast } = useStore();
  const createCategoryMut = CategoryQuery.useMutationCreateCategory();
  const [newCategoryName, setNewCategoryName] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    try {
      await createCategoryMut.mutateAsync({
        name: newCategoryName.trim(),
      });
      setNewCategoryName("");
      showToast("Category created successfully.");
    } catch {
      showToast("Failed to create category.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-start mb-4">
      <Input
        placeholder="New category name (e.g. Chronograph, Diver)..."
        value={newCategoryName}
        onChange={(e) => setNewCategoryName(e.target.value)}
        className="mb-0 flex-1"
      />
      <Button
        type="submit"
        size="small"
        loading={createCategoryMut.isPending}
        className="h-[42px]"
      >
        Add Category
      </Button>
    </form>
  );
};

export default CategoryEditor;
