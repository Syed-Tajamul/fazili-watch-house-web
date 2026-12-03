"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { BrandQuery } from "@/apiService";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import Button from "@/components/buttons/Button";
import { Div, Flex, Img } from "@/components/general/BaseComponents";
import SearchInput from "@/components/Inputs/SearchInput";
import Label from "@/components/Labels/Labels";
import Pagination, { usePagination } from "@/components/table/Pagination";
import Table from "@/components/table/Table";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";
import BrandEditor from "./BrandEditor";

interface BrandListProps {
  brands: IBackendBrand[];
  onOpenEditor?: (brandUuid?: string | null) => void;
}

export const BrandList: React.FC<BrandListProps> = ({
  brands,
  onOpenEditor,
}) => {
  const router = useRouter();
  const { showToast } = useStore();
  const deleteBrandMut = BrandQuery.useMutationDestroyBrand();
  const [search, setSearch] = React.useState("");
  const [localEditor, setLocalEditor] = React.useState<{
    open: boolean;
    brandUuid: string | null;
  }>({ open: false, brandUuid: null });

  const openEditor = (uuid: string | null = null) => {
    if (onOpenEditor) {
      onOpenEditor(uuid);
    } else if (uuid) {
      router.push(`${AppRoutes.AdminBrands}/${encodeURIComponent(uuid)}`);
    } else {
      router.push(AppRoutes.AdminBrandEditor);
    }
  };

  const filteredBrands = React.useMemo(
    () =>
      brands.filter((b) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return (
          b.name.toLowerCase().includes(q) ||
          (b.description || "").toLowerCase().includes(q)
        );
      }),
    [brands, search]
  );

  const {
    page,
    setPage,
    resetPage,
    totalPages,
    totalItems,
    pageSize,
    paginatedItems,
  } = usePagination(filteredBrands, 10);

  if (localEditor.open) {
    return (
      <BrandEditor
        isOpen
        brandUuid={localEditor.brandUuid}
        onClose={() => setLocalEditor({ open: false, brandUuid: null })}
      />
    );
  }

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <Flex className="justify-between gap-4 mb-5 flex-wrap items-center">
        <SearchInput
          placeholder="Filter brands by name or story..."
          onSearch={(val) => {
            setSearch(val);
            resetPage();
          }}
        />
        <Flex className="gap-3 items-center">
          <span className="text-xs text-olive">
            {filteredBrands.length} brands
          </span>
          <Button size="small" onClick={() => openEditor(null)}>
            + Add Brand
          </Button>
        </Flex>
      </Flex>

      <Table
        header={[
          { key: "brand", title: "Brand" },
          { key: "assets", title: "Assets" },
          { key: "status", title: "Status" },
          { key: "actions", title: "Actions" },
        ]}
        data={paginatedItems.map((b) => ({
          brand: (
            <Flex className="gap-3">
              {b.imageUrl || b.logoUrl ? (
                <Img
                  src={b.logoUrl || b.imageUrl || "/assets/favicon.svg"}
                  alt={b.name}
                  className="w-10 h-10 object-contain bg-surface-photo p-1.5 rounded-[4px]"
                />
              ) : (
                <div className="w-10 h-10 bg-surface-photo rounded-[4px] flex items-center justify-center font-mono text-[10px] font-bold text-olive">
                  {b.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <Div>
                <strong className="block text-xs">{b.name}</strong>
                <small className="text-[10px] text-olive line-clamp-1 max-w-[260px]">
                  {b.description || "No description"}
                </small>
              </Div>
            </Flex>
          ),
          assets: (
            <span className="font-mono text-[10px] text-olive">
              {b.logoUrl ? "Logo" : "—"} · {b.imageUrl ? "Banner" : "—"}
            </span>
          ),
          status: (
            <Label variant={b.isActive ? "success" : "neutral"}>
              {b.isActive ? "Active" : "Draft"}
            </Label>
          ),
          actions: (
            <Flex className="gap-3">
              <button
                type="button"
                onClick={() => openEditor(b.uuid)}
                className="text-xs font-semibold text-ink underline cursor-pointer"
              >
                Edit
              </button>
              <Link
                href={buildRoute(AppRoutes.Brand, { id: b.uuid })}
                className="text-xs underline hover:text-ink"
              >
                View ↗
              </Link>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await deleteBrandMut.mutateAsync(b.uuid);
                    showToast(`Deleted ${b.name}.`);
                  } catch (err) {
                    showToast(
                      (err as { message?: string })?.message ||
                        "Could not delete brand."
                    );
                  }
                }}
                className="text-xs text-status-error-text underline cursor-pointer"
              >
                Delete
              </button>
            </Flex>
          ),
        }))}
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

export default BrandList;
