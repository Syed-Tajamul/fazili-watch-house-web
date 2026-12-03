"use client";

import React from "react";

import {
  BrandQuery,
  CategoryQuery,
  ReviewQuery,
  UserQuery,
} from "@/apiService";
import { Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { useStore } from "@/providers/StoreProvider";

import AdministrationDashboard from "./Overview/AdministrationDashboard";
import ProductList from "./Products/ProductList";
import BrandList from "./Brands/BrandList";
import CategoryList from "./Categories/CategoryList";
import ReviewList from "./Reviews/ReviewList";
import UserManagement from "./Users/UserManagement";
import SettingsView from "./Settings/SettingsView";

const tabMeta: Record<string, { title: string; subtitle: string }> = {
  overview: {
    title: "Your store, at a glance.",
    subtitle: "Live storefront summary and quick actions.",
  },
  products: {
    title: "The watch collection.",
    subtitle: "Manage watches, pricing, and stock.",
  },
  brands: {
    title: "Watch brands.",
    subtitle: "Manage heritage brands, logos, and editorial imagery.",
  },
  categories: {
    title: "Watch categories.",
    subtitle: "Organize watch styles, parent groups, and slugs.",
  },
  orders: {
    title: "Good times, incoming.",
    subtitle: "Order queue (coming soon).",
  },
  promotions: {
    title: "Promotions & Reviews.",
    subtitle: "Moderate customer reviews and ratings.",
  },
  affiliates: {
    title: "Good times, shared.",
    subtitle: "Partner records (coming soon).",
  },
  rewards: {
    title: "Customer reviews & loyalty.",
    subtitle: "Moderate customer reviews and feedback.",
  },
  customers: {
    title: "Your kind of people.",
    subtitle: "View and manage customer accounts.",
  },
  integrations: {
    title: "Ready for the next step.",
    subtitle: "Storefront connection and service status.",
  },
  settings: {
    title: "Make the store yours.",
    subtitle: "General store status and configuration.",
  },
  team: {
    title: "Your team.",
    subtitle: "Manage admin and staff access.",
  },
  profile: {
    title: "Your account.",
    subtitle: "Signed-in administrator profile.",
  },
};

export const Administration: React.FC<{ tab: string }> = ({ tab }) => {
  const { products, authUser, isBackendConnected } = useStore();

  const { data: adminBrandsRes } = BrandQuery.useQueryGetAdminBrands({ limit: 100 });
  const { data: adminCategoriesRes } = CategoryQuery.useQueryGetAdminCategories({
    limit: 100,
  });
  const { data: adminUsersRes } = UserQuery.useQueryGetAdminUsers();
  const { data: adminReviewsRes } = ReviewQuery.useQueryGetAdminReviews();

  const activeTab = tabMeta[tab] ? tab : "overview";
  const meta = tabMeta[activeTab];

  const adminBrands = adminBrandsRes?.data?.brands ?? [];
  const adminCategories = adminCategoriesRes?.data?.categories ?? [];
  const adminUsers = adminUsersRes?.data?.users ?? [];
  const adminReviews = adminReviewsRes?.data?.reviews ?? [];

  return (
    <Div>
      <Flex className="justify-between gap-4 mb-8 flex-wrap">
        <Div>
          <Eyebrow className="text-[9px] text-[#839171] mb-2">
            FAZLI WATCH HOUSE / {activeTab.toUpperCase()}
          </Eyebrow>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            {meta.title}
          </h1>
          <p className="text-xs text-olive mt-1.5">{meta.subtitle}</p>
        </Div>
        <div className="font-mono text-[10px] bg-[#e5edda] border border-[#cddbbd] px-3 py-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#75a240]" />
          {isBackendConnected ? "STORE ONLINE" : "CONNECTING"}
        </div>
      </Flex>

      {activeTab === "overview" && (
        <AdministrationDashboard
          products={products}
          brands={adminBrands}
          categories={adminCategories}
          users={adminUsers}
        />
      )}

      {activeTab === "products" && (
        <ProductList
          products={products}
          brands={adminBrands}
          categories={adminCategories}
        />
      )}

      {activeTab === "brands" && <BrandList brands={adminBrands} />}

      {activeTab === "categories" && (
        <CategoryList categories={adminCategories} />
      )}

      {(activeTab === "rewards" || activeTab === "promotions") && (
        <ReviewList reviews={adminReviews} />
      )}

      {(activeTab === "customers" || activeTab === "team") && (
        <UserManagement users={adminUsers} />
      )}

      {(activeTab === "orders" || activeTab === "affiliates") && (
        <div className="bg-white border border-border-cream rounded-[5px] p-6">
          <Label variant="warning">Coming soon</Label>
          <p className="text-xs text-olive mt-3">
            The {activeTab} section will be available here soon.
          </p>
        </div>
      )}

      {activeTab === "integrations" && (
        <SettingsView
          isBackendConnected={isBackendConnected}
          authUser={authUser}
          mode="integrations"
        />
      )}

      {activeTab === "settings" && (
        <SettingsView
          isBackendConnected={isBackendConnected}
          authUser={authUser}
          mode="settings"
        />
      )}

      {activeTab === "profile" && (
        <SettingsView
          isBackendConnected={isBackendConnected}
          authUser={authUser}
          mode="profile"
        />
      )}
    </Div>
  );
};

export default Administration;
