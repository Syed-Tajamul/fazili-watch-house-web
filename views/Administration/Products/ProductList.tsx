"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ProductQuery } from "@/apiService";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import Button from "@/components/buttons/Button";
import { Div, Flex, Img } from "@/components/general/BaseComponents";
import SearchInput from "@/components/Inputs/SearchInput";
import Label from "@/components/Labels/Labels";
import Pagination, { usePagination } from "@/components/table/Pagination";
import Table from "@/components/table/Table";
import { formatMoney, type WatchProduct } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";
import ProductEditor from "./ProductEditor";

interface ProductListProps {
  products: WatchProduct[];
  brands: IBackendBrand[];
  categories: IBackendCategory[];
  onOpenEditor?: (productUuid?: string | null) => void;
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  brands,
  categories,
  onOpenEditor,
}) => {
  const router = useRouter();
  const { showToast } = useStore();
  const deleteProductMut = ProductQuery.useMutationDestroyProduct();

  const [productSearch, setProductSearch] = React.useState("");
  const [localEditor, setLocalEditor] = React.useState<{
    open: boolean;
    productUuid: string | null;
  }>({ open: false, productUuid: null });

  const openEditor = (uuid: string | null = null) => {
    if (onOpenEditor) {
      onOpenEditor(uuid);
    } else if (uuid) {
      router.push(
        `${AppRoutes.AdminProducts}/${encodeURIComponent(uuid)}`
      );
    } else {
      router.push(AppRoutes.AdminProductEditor);
    }
  };

  const filteredProducts = React.useMemo(
    () =>
      products.filter((p) => {
        const q = productSearch.trim().toLowerCase();
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q)
        );
      }),
    [products, productSearch]
  );

  const {
    page,
    setPage,
    resetPage,
    totalPages,
    totalItems,
    pageSize,
    paginatedItems,
  } = usePagination(filteredProducts, 10);

  if (localEditor.open) {
    return (
      <ProductEditor
        isOpen
        productUuid={localEditor.productUuid}
        onClose={() => setLocalEditor({ open: false, productUuid: null })}
        brands={brands}
        categories={categories}
      />
    );
  }

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <Flex className="justify-between gap-4 mb-5 flex-wrap items-center">
        <SearchInput
          placeholder="Filter watches by title, brand, or model..."
          onSearch={(val) => {
            setProductSearch(val);
            resetPage();
          }}
        />
        <Flex className="gap-3 items-center">
          <span className="text-xs text-olive">
            {filteredProducts.length} watches
          </span>
          <Button size="small" onClick={() => openEditor(null)}>
            + Add Watch
          </Button>
        </Flex>
      </Flex>

      <Table
        header={[
          { key: "watch", title: "Watch" },
          { key: "model", title: "Model" },
          { key: "category", title: "Display" },
          { key: "price", title: "Price" },
          { key: "stock", title: "Stock" },
          { key: "actions", title: "Actions" },
        ]}
        data={paginatedItems.map((p) => ({
          watch: (
            <Flex className="gap-3">
              <Img
                src={p.image}
                alt={p.name}
                className="w-9 h-10 object-contain bg-surface-photo p-1 mix-blend-multiply"
              />
              <Div>
                <strong className="block text-xs">{p.name}</strong>
                <small className="text-[10px] text-olive">{p.brand}</small>
              </Div>
            </Flex>
          ),
          model: <span className="font-mono text-[11px]">{p.model}</span>,
          category: p.category,
          price: formatMoney(p.price),
          stock: (
            <Label variant={p.stock > 5 ? "success" : "warning"}>
              {p.stock} in stock
            </Label>
          ),
          actions: (
            <Flex className="gap-3">
              <button
                type="button"
                onClick={() => openEditor(p.uuid)}
                className="text-xs font-semibold text-ink underline cursor-pointer"
              >
                Edit
              </button>
              <Link
                href={buildRoute(AppRoutes.Product, { id: p.uuid })}
                className="text-xs underline hover:text-ink"
              >
                View ↗
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await deleteProductMut.mutateAsync({ uuid: p.uuid });
                  showToast(`Deleted ${p.name}.`);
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

export default ProductList;
