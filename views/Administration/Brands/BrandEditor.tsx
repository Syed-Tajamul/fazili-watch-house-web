"use client";

import React from "react";

import { BrandQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import Input from "@/components/Inputs/Input";
import { useStore } from "@/providers/StoreProvider";

export const BrandEditor: React.FC = () => {
  const { showToast } = useStore();
  const createBrandMut = BrandQuery.useMutationCreateBrand();
  const [newBrandName, setNewBrandName] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrandName.trim()) return;

    try {
      await createBrandMut.mutateAsync({ name: newBrandName.trim() });
      setNewBrandName("");
      showToast("Brand created successfully.");
    } catch {
      showToast("Failed to create brand.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-start mb-4">
      <Input
        placeholder="New brand name (e.g. Omega, Seiko)..."
        value={newBrandName}
        onChange={(e) => setNewBrandName(e.target.value)}
        className="mb-0 flex-1"
      />
      <Button
        type="submit"
        size="small"
        loading={createBrandMut.isPending}
        className="h-[42px]"
      >
        Add Brand
      </Button>
    </form>
  );
};

export default BrandEditor;
