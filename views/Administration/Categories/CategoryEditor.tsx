"use client";

import React from "react";

import { CategoryQuery } from "@/apiService";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import { useStore } from "@/providers/StoreProvider";
import { cn } from "@/utils/helper";
import {
  EditorCard,
  EditorHeaderBar,
  editorInputCls,
  editorLabelCls,
  EditorToggleRow,
} from "../shared/EditorUI";

export interface CategoryEditorProps {
  isOpen?: boolean;
  onClose?: () => void;
  categoryUuid?: string | null;
  categories?: IBackendCategory[];
}

function toSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const CategoryEditor: React.FC<CategoryEditorProps> = ({
  isOpen = true,
  onClose,
  categoryUuid,
  categories = [],
}) => {
  const { showToast } = useStore();
  const isEditMode = Boolean(categoryUuid);

  const { data: categoryDetailRes, isLoading: isLoadingCategory } =
    CategoryQuery.useQueryGetAdminCategory(categoryUuid || "");
  const createCategoryMut = CategoryQuery.useMutationCreateCategory();
  const updateCategoryMut = CategoryQuery.useMutationUpdateCategory(
    categoryUuid || ""
  );

  const [slugTouched, setSlugTouched] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    slug: "",
    parentUuid: "",
    description: "",
    eyebrow: "",
    isActive: true,
  });

  React.useEffect(() => {
    if (!isEditMode) {
      setSlugTouched(false);
      setFormData({
        name: "",
        slug: "",
        parentUuid: "",
        description: "",
        eyebrow: "",
        isActive: true,
      });
      return;
    }

    const remote = categoryDetailRes?.data?.category;
    if (!remote) return;

    const meta = (remote.meta ?? {}) as Record<string, unknown>;
    setSlugTouched(true);
    setFormData({
      name: remote.name || "",
      slug: remote.slug || "",
      parentUuid: remote.parent_uuid || "",
      description:
        (typeof meta.description === "string"
          ? meta.description
          : remote.description) || "",
      eyebrow: typeof meta.eyebrow === "string" ? meta.eyebrow : "",
      isActive: remote.is_active ?? remote.isActive ?? true,
    });
  }, [isEditMode, categoryDetailRes]);

  if (!isOpen) return null;

  if (isEditMode && isLoadingCategory) {
    return (
      <div className="space-y-6">
        <div className="h-16 rounded-[8px] bg-white border border-[#E6E4DD] animate-pulse" />
        <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-6">
          <div className="h-[400px] rounded-[10px] bg-white border border-[#E6E4DD] animate-pulse" />
          <div className="h-[400px] rounded-[10px] bg-white border border-[#E6E4DD] animate-pulse" />
        </div>
      </div>
    );
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      name: value,
      slug: !isEditMode && !slugTouched ? toSlug(value) : prev.slug,
    }));
  };

  const handleFieldChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "slug") {
      setSlugTouched(true);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const parentOptions = categories.filter((c) => c.uuid !== categoryUuid);
  const selectedParentName =
    parentOptions.find((c) => c.uuid === formData.parentUuid)?.name || null;

  const isSaving = createCategoryMut.isPending || updateCategoryMut.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast("Please enter a category name.");
      return;
    }

    const existingMeta =
      isEditMode && categoryDetailRes?.data?.category?.meta
        ? { ...categoryDetailRes.data.category.meta }
        : {};
    const nextMeta: Record<string, unknown> = {
      ...existingMeta,
      ...(formData.description.trim()
        ? { description: formData.description.trim() }
        : {}),
      ...(formData.eyebrow.trim()
        ? { eyebrow: formData.eyebrow.trim() }
        : {}),
    };
    if (!formData.description.trim()) delete nextMeta.description;
    if (!formData.eyebrow.trim()) delete nextMeta.eyebrow;

    const payload = {
      name: formData.name.trim(),
      slug: formData.slug.trim() ? toSlug(formData.slug) : undefined,
      parent_uuid: formData.parentUuid || null,
      is_active: formData.isActive,
      meta: Object.keys(nextMeta).length > 0 ? nextMeta : null,
    };

    try {
      if (isEditMode && categoryUuid) {
        await updateCategoryMut.mutateAsync(payload);
        showToast(`Updated ${payload.name} successfully.`);
      } else {
        await createCategoryMut.mutateAsync(payload);
        showToast(`Created ${payload.name} successfully.`);
      }
      onClose?.();
    } catch (err) {
      showToast(
        (err as { message?: string })?.message ||
          `Failed to ${isEditMode ? "update" : "create"} category.`
      );
    }
  };

  const previewSlug = toSlug(formData.slug || formData.name || "category");

  return (
    <form onSubmit={handleSubmit} className="pb-12">
      <EditorHeaderBar
        sectionBreadcrumb="FAZLI WATCH HOUSE / CATEGORIES"
        modeLabel={isEditMode ? "EDIT CATEGORY" : "NEW CATEGORY"}
        title={
          formData.name.trim() ||
          (isEditMode ? "Edit Category" : "Add New Category")
        }
        isActive={formData.isActive}
        onBack={() => onClose?.()}
        isSaving={isSaving}
        saveLabel="Save Category"
      />

      <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-6 items-start">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          <EditorCard
            eyebrow="01 — CORE DETAILS"
            title="Category Information"
            subtitle="Name, URL slug, and storefront summary."
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={editorLabelCls}>
                    CATEGORY NAME <span className="text-[#B84A39]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={120}
                    placeholder="e.g. Diver, Chronograph, Dress"
                    value={formData.name}
                    onChange={handleNameChange}
                    className={editorInputCls}
                  />
                </div>

                <div>
                  <label className={editorLabelCls}>URL SLUG</label>
                  <input
                    type="text"
                    name="slug"
                    maxLength={140}
                    placeholder="auto-generated-from-name"
                    value={formData.slug}
                    onChange={handleFieldChange}
                    className={cn(editorInputCls, "font-mono")}
                  />
                </div>
              </div>

              <div>
                <label className={editorLabelCls}>DESCRIPTION</label>
                <div className="relative">
                  <textarea
                    name="description"
                    rows={4}
                    maxLength={500}
                    placeholder="Describe the watch styles and complications grouped under this category..."
                    value={formData.description}
                    onChange={handleFieldChange}
                    className={cn(editorInputCls, "pb-7 resize-y")}
                  />
                  <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-[#8B8F83] pointer-events-none">
                    {formData.description.length} / 500
                  </span>
                </div>
              </div>
            </div>
          </EditorCard>

          <EditorCard
            eyebrow="02 — HIERARCHY & METADATA"
            title="Structure & Placement"
            subtitle="Nest sub-categories and customize badge labels."
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={editorLabelCls}>PARENT CATEGORY</label>
                <select
                  name="parentUuid"
                  value={formData.parentUuid}
                  onChange={handleFieldChange}
                  className={editorInputCls}
                >
                  <option value="">None (Top-level category)</option>
                  {parentOptions.map((cat) => (
                    <option key={cat.uuid} value={cat.uuid}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-[#8B8F83] mt-1">
                  Optional parent to create nested watch collections.
                </p>
              </div>

              <div>
                <label className={editorLabelCls}>EYEBROW / BADGE LABEL</label>
                <input
                  type="text"
                  name="eyebrow"
                  placeholder="e.g. DIVE SERIES"
                  value={formData.eyebrow}
                  onChange={handleFieldChange}
                  className={cn(editorInputCls, "font-mono")}
                />
              </div>
            </div>
          </EditorCard>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6 xl:sticky xl:top-24">
          <EditorCard
            eyebrow="VISIBILITY"
            title="Storefront Status"
            compact
          >
            <div className="divide-y divide-[#E6E4DD]">
              <EditorToggleRow
                checked={formData.isActive}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, isActive: val }))
                }
                label="Active Category"
                description="Show in shop filters and storefront navigation"
              />
            </div>
          </EditorCard>

          <EditorCard
            eyebrow="LIVE PREVIEW"
            title="Category Filter Card"
            compact
          >
            <div className="border border-[#E6E4DD] rounded-[8px] overflow-hidden bg-white p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#72776B]">
                  {formData.eyebrow.trim() ||
                    (selectedParentName
                      ? `SUB-CATEGORY · ${selectedParentName.toUpperCase()}`
                      : "TOP-LEVEL COLLECTION")}
                </span>
                <span
                  className={cn(
                    "font-mono text-[9px] font-bold tracking-[0.1em] uppercase px-2 py-0.5 rounded-[3px]",
                    formData.isActive
                      ? "bg-[#D9F154] text-[#1C1C1A]"
                      : "bg-[#FDF3E1] text-[#8A5A12]"
                  )}
                >
                  {formData.isActive ? "ACTIVE" : "DRAFT"}
                </span>
              </div>

              <div className="text-lg font-bold text-[#1C1C1A] truncate">
                {formData.name.trim() || "Category name"}
              </div>

              <div className="mt-2 inline-block bg-[#F4F3EC] border border-[#E6E4DD] rounded-[4px] px-2.5 py-1 font-mono text-[10px] text-[#4C5B32]">
                /shop?category={previewSlug}
              </div>

              <p className="text-[11px] text-[#72776B] mt-3 leading-relaxed">
                {formData.description.trim() ||
                  "Customer-facing description for this watch category."}
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#72776B] mt-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#648239]" />
              <span>Preview updates as you edit</span>
            </div>
          </EditorCard>
        </div>
      </div>
    </form>
  );
};

export default CategoryEditor;
