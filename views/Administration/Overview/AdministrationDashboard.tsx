"use client";

import React from "react";
import Link from "next/link";

import { Div, Flex, Img } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import Table from "@/components/table/Table";
import { formatMoney, type WatchProduct } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import type { IAdminUser } from "@/apiService/user/userTypes";

interface AdministrationDashboardProps {
  products: WatchProduct[];
  brands: IBackendBrand[];
  categories: IBackendCategory[];
  users: IAdminUser[];
}

export const AdministrationDashboard: React.FC<AdministrationDashboardProps> = ({
  products,
  brands,
  categories,
  users,
}) => {
  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-border-cream rounded-[5px] p-5">
          <span className="text-[11px] text-olive">Products</span>
          <strong className="block text-3xl font-semibold my-2">
            {products.length}
          </strong>
          <small className="text-[10px] text-olive">In catalogue</small>
        </div>
        <div className="bg-white border border-border-cream rounded-[5px] p-5">
          <span className="text-[11px] text-olive">Brands</span>
          <strong className="block text-3xl font-semibold my-2">
            {brands.length}
          </strong>
          <small className="text-[10px] text-olive">Active brands</small>
        </div>
        <div className="bg-white border border-border-cream rounded-[5px] p-5">
          <span className="text-[11px] text-olive">Categories</span>
          <strong className="block text-3xl font-semibold my-2">
            {categories.length}
          </strong>
          <small className="text-[10px] text-olive">Store categories</small>
        </div>
        <div className="bg-white border border-border-cream rounded-[5px] p-5">
          <span className="text-[11px] text-olive">Users</span>
          <strong className="block text-3xl font-semibold my-2">
            {users.length}
          </strong>
          <small className="text-[10px] text-olive">Registered accounts</small>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6">
        <div className="bg-white border border-border-cream rounded-[5px] p-6">
          <h2 className="text-lg font-bold mb-4">Recent products</h2>
          <Table
            header={[
              { key: "watch", title: "Watch" },
              { key: "price", title: "Price" },
              { key: "stock", title: "Stock" },
            ]}
            data={products.slice(0, 5).map((p) => ({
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
              price: formatMoney(p.price),
              stock: (
                <Label
                  variant={
                    p.stock > 5 ? "success" : p.stock > 0 ? "warning" : "error"
                  }
                >
                  {p.stock} left
                </Label>
              ),
            }))}
          />
        </div>

        <div className="bg-white border border-border-cream rounded-[5px] p-6">
          <h2 className="text-lg font-bold mb-4">Quick actions</h2>
          <div className="flex flex-col gap-2.5">
            {[
              { label: "Manage watches", href: AppRoutes.AdminProducts },
              { label: "Manage brands", href: AppRoutes.AdminBrands },
              { label: "Manage categories", href: AppRoutes.AdminCategories },
              { label: "Moderate reviews", href: AppRoutes.AdminRewards },
              { label: "Manage users", href: AppRoutes.AdminCustomers },
            ].map((act) => (
              <Link
                key={act.href}
                href={act.href}
                className="flex justify-between p-3.5 bg-[#f4f6ee] border border-border-cream text-xs rounded-[3px] hover:bg-lime/40 transition-colors"
              >
                <span>{act.label}</span>
                <span>↗</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdministrationDashboard;
