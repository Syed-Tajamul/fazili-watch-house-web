"use client";

import React from "react";

import { BrandQuery } from "@/apiService";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import Label from "@/components/Labels/Labels";
import Table from "@/components/table/Table";
import BrandEditor from "./BrandEditor";

interface BrandListProps {
  brands: IBackendBrand[];
}

export const BrandList: React.FC<BrandListProps> = ({ brands }) => {
  const deleteBrandMut = BrandQuery.useMutationDestroyBrand();

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6 space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold">Brands ({brands.length})</h2>
      </div>

      <BrandEditor />

      <Table
        header={[
          { key: "name", title: "Brand" },
          { key: "status", title: "Status" },
          { key: "action", title: "Action" },
        ]}
        data={brands.map((b) => ({
          name: b.name,
          status: (
            <Label variant={b.isActive ? "success" : "neutral"}>
              {b.isActive ? "Active" : "Inactive"}
            </Label>
          ),
          action: (
            <button
              type="button"
              onClick={() => deleteBrandMut.mutate(b.uuid)}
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

export default BrandList;
