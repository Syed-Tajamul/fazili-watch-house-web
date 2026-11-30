"use client";

import React from "react";
import Link from "next/link";

import { ProductQuery } from "@/apiService";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import Button from "@/components/buttons/Button";
import { Div, Flex, Img } from "@/components/general/BaseComponents";
import SearchInput from "@/components/Inputs/SearchInput";
import Label from "@/components/Labels/Labels";
import Table from "@/components/table/Table";
import { formatMoney, type WatchProduct } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";
import ProductEditor from "./ProductEditor";

interface ProductListProps {
  products: WatchProduct[];
  brands: IBackendBrand[];
  categories: IBackendCategory[];
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  brands,
  categories,
}) => {
  const { showToast } = useStore();
  const deleteProductMut = ProductQuery.useMutationDestroyProduct();

  const [productSearch, setProductSearch] = React.useState("");
  const [isEditorOpen, setIsEditorOpen] = React.useState(false);

  const filteredProducts = products.filter((p) => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.model.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <Flex className="justify-between gap-4 mb-5 flex-wrap items-center">
        <SearchInput
          placeholder="Filter watches by title, brand, or model..."
          onSearch={setProductSearch}
        />
        <Flex className="gap-3 items-center">
          <span className="text-xs text-olive">
            {filteredProducts.length} watches
          </span>
          <Button size="small" onClick={() => setIsEditorOpen(true)}>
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
        data={filteredProducts.map((p) => ({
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

      <ProductEditor
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        brands={brands}
        categories={categories}
      />
    </div>
  );
};

export default ProductList;
