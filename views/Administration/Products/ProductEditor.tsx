"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

import { ProductQuery } from "@/apiService";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import { Img } from "@/components/general/BaseComponents";
import { formatMoney } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

export interface ProductEditorProps {
  isOpen?: boolean;
  onClose: () => void;
  brands: IBackendBrand[];
  categories: IBackendCategory[];
  productUuid?: string | null;
}

interface GalleryItem {
  id: string;
  imageUrl: string;
  altText: string;
}

const DISPLAY_OPTIONS = ["Analog", "Digital", "Chronograph", "Ana-Digi", "Smart", "Hybrid"];
const MOVEMENT_OPTIONS = [
  "Automatic",
  "Quartz",
  "Eco-Drive Solar",
  "Mechanical",
  "Solar",
  "Kinetic",
  "Smart",
];
const STRAP_OPTIONS = [
  "Stainless Steel",
  "Leather",
  "Silicone",
  "Polyurethane",
  "Resin",
  "Titanium",
  "Mesh",
  "Nylon",
];
const WATER_RESISTANCE_OPTIONS = [
  "",
  "30m",
  "50m",
  "100m",
  "200m",
  "300m",
  "30 metres",
  "50 metres",
  "100 metres",
  "200 metres",
];

const COLOR_SWATCH_MAP: Record<string, string> = {
  black: "#1C1C1A",
  blue: "#24478F",
  navy: "#1A2B4C",
  green: "#2B5B3F",
  silver: "#C8CCD0",
  gold: "#C8A24A",
  "rose gold": "#C98A7A",
  white: "#F5F5F0",
  grey: "#787B7E",
  gray: "#787B7E",
  brown: "#6F4E37",
  red: "#9E2A2B",
  orange: "#D96B27",
  beige: "#D8CEB8",
  cream: "#EDE8D8",
};

function getColorHex(name: string): string {
  const key = name.trim().toLowerCase();
  if (!key) return "#1C1C1A";
  if (COLOR_SWATCH_MAP[key]) return COLOR_SWATCH_MAP[key];
  for (const [k, hex] of Object.entries(COLOR_SWATCH_MAP)) {
    if (key.includes(k)) return hex;
  }
  return "#47503F";
}

function getFileNameFromUrl(url: string): string {
  const clean = url.split("?")[0]?.split("#")[0] || "";
  const parts = clean.split("/").filter(Boolean);
  return parts[parts.length - 1] || "watch-image";
}

function mergeSelectOptions(options: string[], current: string): string[] {
  const trimmed = current.trim();
  if (!trimmed || options.includes(trimmed)) return options;
  return [trimmed, ...options];
}

const fieldInputCls =
  "w-full text-xs border border-[#E6E4DD] focus:border-[#1C1C1A] rounded-[6px] px-3 py-2.5 bg-white text-[#1C1C1A] placeholder:text-[#A3A69C] outline-none transition-colors";
const microLabelCls =
  "block font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[#72776B] mb-1.5";

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  label,
  description,
}) => (
  <div className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
    <div>
      <div className="text-xs font-semibold text-[#1C1C1A]">{label}</div>
      <div className="text-[11px] text-[#72776B] mt-0.5">{description}</div>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200",
        checked ? "bg-[#1C1C1A]" : "bg-[#D6DACB]"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200",
          checked ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  </div>
);

export const ProductEditor: React.FC<ProductEditorProps> = ({
  isOpen = true,
  onClose,
  brands,
  categories,
  productUuid,
}) => {
  const { showToast } = useStore();
  const isEditMode = Boolean(productUuid);

  const { data: productDetailRes, isLoading: isLoadingProduct } =
    ProductQuery.useQueryGetProduct({ uuid: productUuid || "" });
  const addProductMut = ProductQuery.useMutationAddProduct();
  const updateProductMut = ProductQuery.useMutationUpdateProduct(
    productUuid || ""
  );

  const [formData, setFormData] = React.useState({
    title: "",
    model: "",
    sku: "",
    description: "",
    display: "Analog",
    movement: "Automatic",
    strapMaterial: "Stainless Steel",
    color: "Black",
    caseMaterial: "",
    caseSizeMm: "",
    waterResistance: "",
    warrantyMonths: "",
    price: "",
    discountPrice: "",
    discountPercent: "",
    gstRate: "0",
    brandId: "",
    categoryId: "",
    stockQuantity: "10",
    lowStockThreshold: "5",
    isActive: true,
    isNewArrival: false,
    isFeatured: false,
  });

  const [gallery, setGallery] = React.useState<GalleryItem[]>([]);
  const [newImageUrl, setNewImageUrl] = React.useState("");
  const [editingAltId, setEditingAltId] = React.useState<string | null>(null);
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);
  const [techSpecsOpen, setTechSpecsOpen] = React.useState(true);

  React.useEffect(() => {
    if (!isEditMode) {
      setFormData({
        title: "",
        model: "",
        sku: "",
        description: "",
        display: "Analog",
        movement: "Automatic",
        strapMaterial: "Stainless Steel",
        color: "Black",
        caseMaterial: "",
        caseSizeMm: "",
        waterResistance: "",
        warrantyMonths: "",
        price: "",
        discountPrice: "",
        discountPercent: "",
        gstRate: "0",
        brandId: "",
        categoryId: "",
        stockQuantity: "10",
        lowStockThreshold: "5",
        isActive: true,
        isNewArrival: false,
        isFeatured: false,
      });
      setGallery([]);
      return;
    }

    const remote = productDetailRes?.data?.product;
    if (!remote) return;

    const mrp = Number(remote.price) || 0;
    const discPrice =
      remote.discountPrice != null && Number(remote.discountPrice) > 0
        ? Number(remote.discountPrice)
        : null;
    const computedPct =
      discPrice && mrp > 0 && discPrice < mrp
        ? Math.round((1 - discPrice / mrp) * 100)
        : remote.discountPercent ?? null;

    setFormData({
      title: remote.title || "",
      model: remote.model || "",
      sku: remote.sku || "",
      description: remote.description || "",
      display: remote.display || "Analog",
      movement: remote.movement || "Automatic",
      strapMaterial: remote.strapMaterial || "Stainless Steel",
      color: remote.color || "Black",
      caseMaterial: remote.caseMaterial || "",
      caseSizeMm: remote.caseSizeMm != null ? String(remote.caseSizeMm) : "",
      waterResistance: remote.waterResistance || "",
      warrantyMonths:
        remote.warrantyMonths != null ? String(remote.warrantyMonths) : "",
      price: remote.price != null ? String(remote.price) : "",
      discountPrice: discPrice != null ? String(discPrice) : "",
      discountPercent: computedPct != null ? String(computedPct) : "",
      gstRate: remote.gstRate != null ? String(remote.gstRate) : "0",
      brandId: remote.brandId != null ? String(remote.brandId) : "",
      categoryId: remote.categoryId != null ? String(remote.categoryId) : "",
      stockQuantity:
        remote.stockQuantity != null ? String(remote.stockQuantity) : "0",
      lowStockThreshold:
        remote.lowStockThreshold != null
          ? String(remote.lowStockThreshold)
          : "5",
      isActive: remote.isActive ?? true,
      isNewArrival: remote.isNewArrival ?? false,
      isFeatured: remote.isFeatured ?? false,
    });

    setGallery(
      (remote.images ?? []).map((img, idx) => ({
        id: img.uuid || `${img.id}-${idx}`,
        imageUrl: img.imageUrl,
        altText: img.altText || `View ${idx + 1}`,
      }))
    );
  }, [isEditMode, productDetailRes]);

  if (!isOpen) return null;

  const handleFieldChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    if (name === "price") {
      const nextPrice = Number(value);
      const currPct = Number(formData.discountPercent);
      let nextDiscPrice = formData.discountPrice;
      if (
        nextPrice > 0 &&
        formData.discountPercent !== "" &&
        currPct > 0 &&
        currPct < 100
      ) {
        nextDiscPrice = String(Math.round(nextPrice * (1 - currPct / 100)));
      }
      setFormData((prev) => ({
        ...prev,
        price: value,
        discountPrice: nextDiscPrice,
      }));
      return;
    }

    if (name === "discountPrice") {
      const mrp = Number(formData.price);
      const disc = Number(value);
      const nextPct =
        value && mrp > 0 && disc > 0 && disc < mrp
          ? String(Math.round((1 - disc / mrp) * 100))
          : "";
      setFormData((prev) => ({
        ...prev,
        discountPrice: value,
        discountPercent: nextPct,
      }));
      return;
    }

    if (name === "discountPercent") {
      const mrp = Number(formData.price);
      const pct = Math.min(100, Math.max(0, Number(value)));
      const nextDiscPrice =
        value && mrp > 0 && pct > 0
          ? String(Math.round(mrp * (1 - pct / 100)))
          : "";
      setFormData((prev) => ({
        ...prev,
        discountPercent: value,
        discountPrice: nextDiscPrice,
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddImage = () => {
    const url = newImageUrl.trim();
    if (!url) return;
    setGallery((prev) => [
      ...prev,
      {
        id: `img-${Date.now()}-${prev.length}`,
        imageUrl: url,
        altText: prev.length === 0 ? "Front view" : `View ${prev.length + 1}`,
      },
    ]);
    setNewImageUrl("");
  };

  const handleRemoveImage = (id: string) => {
    setGallery((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMoveImage = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= gallery.length || fromIdx === toIdx) return;
    setGallery((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      if (moved) next.splice(toIdx, 0, moved);
      return next;
    });
  };

  const mrpNum = Number(formData.price) || 0;
  const discPriceNum =
    formData.discountPrice.trim() !== "" ? Number(formData.discountPrice) : null;
  const hasDiscount =
    discPriceNum !== null && discPriceNum > 0 && mrpNum > discPriceNum;
  const effectivePrice = hasDiscount && discPriceNum ? discPriceNum : mrpNum;
  const discountPct =
    hasDiscount && mrpNum > 0
      ? Math.round((1 - effectivePrice / mrpNum) * 100)
      : 0;
  const gstNum = Math.min(100, Math.max(0, Number(formData.gstRate) || 0));
  const stockNum = Math.max(0, Math.floor(Number(formData.stockQuantity) || 0));
  const thresholdNum = Math.max(
    0,
    Math.floor(Number(formData.lowStockThreshold) || 0)
  );

  const computedStockStatus =
    stockNum <= 0
      ? "out_of_stock"
      : stockNum <= thresholdNum
        ? "low_stock"
        : "in_stock";

  const selectedBrandName =
    brands.find((b) => String(b.id) === formData.brandId)?.name ||
    "Fazli Watch House";
  const selectedCategoryName =
    categories.find((c) => String(c.id) === formData.categoryId)?.name ||
    formData.display;
  const primaryGalleryItem = gallery[0] ?? null;

  const isSaving = addProductMut.isPending || updateProductMut.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.model.trim() || mrpNum <= 0) {
      showToast("Please enter a valid Watch Title, Model Number, and Price.");
      return;
    }

    if (discPriceNum !== null && discPriceNum >= mrpNum) {
      showToast("Discount price must be lower than MRP / Base Price.");
      return;
    }

    const payload = {
      title: formData.title.trim(),
      model: formData.model.trim(),
      sku: formData.sku.trim() || null,
      description:
        formData.description.trim() || "Precision watch crafted for everyday wear.",
      display: formData.display.trim(),
      movement: formData.movement.trim(),
      strapMaterial: formData.strapMaterial.trim(),
      color: formData.color.trim() || "Black",
      caseMaterial: formData.caseMaterial.trim() || null,
      caseSizeMm: formData.caseSizeMm ? Number(formData.caseSizeMm) : null,
      waterResistance: formData.waterResistance.trim() || null,
      warrantyMonths: formData.warrantyMonths
        ? Number(formData.warrantyMonths)
        : null,
      price: mrpNum,
      discountPrice: hasDiscount ? discPriceNum : null,
      discountPercent: hasDiscount ? discountPct : null,
      gstRate: gstNum,
      brandId: formData.brandId ? Number(formData.brandId) : null,
      categoryId: formData.categoryId ? Number(formData.categoryId) : null,
      stockQuantity: stockNum,
      lowStockThreshold: thresholdNum,
      stockStatus: computedStockStatus as
        | "in_stock"
        | "low_stock"
        | "out_of_stock",
      isActive: formData.isActive,
      isNewArrival: formData.isNewArrival,
      isFeatured: formData.isFeatured,
      images: gallery.map((item, idx) => ({
        imageUrl: item.imageUrl,
        altText: item.altText.trim() || null,
        sortOrder: idx,
      })),
    };

    try {
      if (isEditMode && productUuid) {
        await updateProductMut.mutateAsync(payload);
        showToast(`Updated ${payload.title} successfully.`);
      } else {
        await addProductMut.mutateAsync(payload);
        showToast(`Added ${payload.title} successfully.`);
      }
      onClose();
    } catch (err) {
      showToast(
        (err as { message?: string })?.message ||
          `Failed to ${isEditMode ? "update" : "create"} watch.`
      );
    }
  };

  if (isEditMode && isLoadingProduct) {
    return (
      <div className="space-y-6">
        <div className="h-16 rounded-[8px] bg-white border border-[#E6E4DD] animate-pulse" />
        <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-6">
          <div className="h-[460px] rounded-[10px] bg-white border border-[#E6E4DD] animate-pulse" />
          <div className="h-[460px] rounded-[10px] bg-white border border-[#E6E4DD] animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="pb-12">
      {/* Sticky Top Editor Header Bar */}
      <header className="sticky top-0 z-20 -mx-5 md:-mx-9 -mt-5 md:-mt-9 px-5 md:px-9 py-4 mb-7 bg-[#FAF9F5]/95 backdrop-blur-xs border-b border-[#E6E4DD] flex items-center justify-between gap-4 flex-wrap">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
            <button
              type="button"
              onClick={onClose}
              className="hover:text-[#1C1C1A] cursor-pointer transition-colors"
            >
              FAZLI WATCH HOUSE / PRODUCTS
            </button>
            <span>/</span>
            <span className="text-[#1C1C1A] font-semibold">
              {isEditMode ? "EDIT WATCH" : "NEW WATCH"}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1C1C1A] mt-0.5 truncate">
            {formData.title.trim() ||
              (isEditMode ? "Edit Watch" : "Add New Watch")}
          </h1>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] font-semibold tracking-[0.12em] uppercase border",
              formData.isActive
                ? "bg-[#EAF3DF] border-[#C8DFAD] text-[#4C6B28]"
                : "bg-[#FDF3E1] border-[#EBD4AA] text-[#8A5A12]"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                formData.isActive ? "bg-[#648239]" : "bg-[#C7831D]"
              )}
            />
            {formData.isActive ? "Active" : "Draft"}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[6px] border border-[#D6DACB] bg-white hover:bg-[#F4F3EC] text-xs font-medium text-[#1C1C1A] cursor-pointer transition-colors"
          >
            ← Back
          </button>

          {isEditMode && productUuid && (
            <Link
              href={buildRoute(AppRoutes.Product, { id: productUuid })}
              target="_blank"
              className="px-3.5 py-2 rounded-[6px] border border-[#D6DACB] bg-white hover:bg-[#F4F3EC] text-xs font-medium text-[#1C1C1A] transition-colors"
            >
              View ↗
            </Link>
          )}

          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2.5 rounded-[6px] bg-[#1C1C1A] hover:bg-[#31352C] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors disabled:opacity-60"
          >
            {isSaving && (
              <Icon icon="mdi:loading" className="w-4 h-4 animate-spin" />
            )}
            <span>Save Watch</span>
          </button>
        </div>
      </header>

      {/* Main 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-6 items-start">
        {/* LEFT COLUMN: 4 Numbered Form Cards */}
        <div className="space-y-6">
          {/* Card 01: Core Details */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E4DD] flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                  01 — CORE DETAILS
                </div>
                <h2 className="text-base font-bold text-[#1C1C1A] mt-0.5">
                  Basic Information
                </h2>
              </div>
              <p className="text-xs text-[#72776B]">
                Core details shown across your storefront.
              </p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className={microLabelCls}>
                  WATCH TITLE <span className="text-[#B84A39]">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g. Citizen Eco-Drive Promaster Diver"
                  value={formData.title}
                  onChange={handleFieldChange}
                  className={fieldInputCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={microLabelCls}>
                    MODEL / REFERENCE NUMBER{" "}
                    <span className="text-[#B84A39]">*</span>
                  </label>
                  <input
                    type="text"
                    name="model"
                    required
                    placeholder="e.g. BN0150-28E"
                    value={formData.model}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "font-mono")}
                  />
                </div>
                <div>
                  <label className={microLabelCls}>SKU</label>
                  <input
                    type="text"
                    name="sku"
                    placeholder="e.g. CTZ-BN0150-28E"
                    value={formData.sku}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "font-mono")}
                  />
                </div>
              </div>

              <div>
                <label className={microLabelCls}>
                  DESCRIPTION <span className="text-[#B84A39]">*</span>
                </label>
                <div className="relative">
                  <textarea
                    name="description"
                    required
                    rows={4}
                    maxLength={500}
                    placeholder="Describe the dial, case craft, movement, and strap experience..."
                    value={formData.description}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "pb-7 resize-y")}
                  />
                  <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-[#8B8F83] pointer-events-none">
                    {formData.description.length} / 500
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Card 02: Media / Product Gallery */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E4DD] flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                  02 — MEDIA
                </div>
                <h2 className="text-base font-bold text-[#1C1C1A] mt-0.5">
                  Product Gallery
                </h2>
              </div>
              <p className="text-xs text-[#72776B]">
                Drag images to set the display order.
              </p>
            </div>

            <div className="p-6 space-y-5">
              {/* Primary Image Showcase Well */}
              <div className="bg-[#F4F3EC] border border-[#E6E4DD] rounded-[8px] p-5 relative min-h-[210px] flex items-center justify-center">
                <span className="absolute top-3.5 left-3.5 bg-[#1C1C1A] text-white font-mono text-[9px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-[4px]">
                  PRIMARY
                </span>

                {primaryGalleryItem ? (
                  <>
                    <div className="w-44 h-44 rounded-[6px] bg-[#E5E6D8] flex items-center justify-center p-4">
                      <Img
                        src={primaryGalleryItem.imageUrl}
                        alt={primaryGalleryItem.altText || formData.title}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="absolute bottom-3 right-3.5 font-mono text-[10px] text-[#72776B]">
                      {getFileNameFromUrl(primaryGalleryItem.imageUrl)}
                    </span>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <Icon
                      icon="lucide:image-plus"
                      className="w-8 h-8 text-[#9FA397] mx-auto mb-2"
                    />
                    <p className="text-xs text-[#72776B]">
                      No watch images added yet. Paste an image URL below.
                    </p>
                  </div>
                )}
              </div>

              {/* Add Image URL Input */}
              <div>
                <label className={microLabelCls}>ADD IMAGE FROM URL</label>
                <div className="flex gap-2.5 flex-wrap sm:flex-nowrap">
                  <input
                    type="text"
                    placeholder="https://images.example.com/watch.jpg or /assets/..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddImage();
                      }
                    }}
                    className={fieldInputCls}
                  />
                  <button
                    type="button"
                    onClick={handleAddImage}
                    className="px-4 py-2.5 rounded-[6px] border border-[#D6DACB] bg-white hover:bg-[#F4F3EC] text-xs font-semibold text-[#1C1C1A] shrink-0 cursor-pointer transition-colors"
                  >
                    + Add Image
                  </button>
                </div>
              </div>

              {/* Reorderable Image Rows */}
              {gallery.length > 0 && (
                <div className="space-y-2.5">
                  {gallery.map((item, idx) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={() => setDraggedIndex(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (draggedIndex !== null) {
                          handleMoveImage(draggedIndex, idx);
                        }
                        setDraggedIndex(null);
                      }}
                      onDragEnd={() => setDraggedIndex(null)}
                      className={cn(
                        "border border-[#E6E4DD] rounded-[8px] px-3.5 py-2.5 flex items-center gap-3 bg-white transition-colors",
                        draggedIndex === idx && "opacity-50 border-[#1C1C1A]"
                      )}
                    >
                      <span
                        title="Drag to reorder"
                        className="text-[#9FA397] cursor-grab active:cursor-grabbing shrink-0"
                      >
                        <Icon icon="lucide:grip-vertical" width={16} height={16} />
                      </span>

                      <div className="relative w-12 h-12 rounded-[5px] bg-[#F4F3EC] border border-[#E6E4DD] p-1 shrink-0">
                        <Img
                          src={item.imageUrl}
                          alt={item.altText}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                        <span className="absolute -bottom-1 -right-1 bg-[#1C1C1A] text-white font-mono text-[9px] px-1 rounded-[3px]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        {editingAltId === item.id ? (
                          <input
                            type="text"
                            autoFocus
                            value={item.altText}
                            onChange={(e) =>
                              setGallery((prev) =>
                                prev.map((g) =>
                                  g.id === item.id
                                    ? { ...g, altText: e.target.value }
                                    : g
                                )
                              )
                            }
                            onBlur={() => setEditingAltId(null)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                setEditingAltId(null);
                              }
                            }}
                            placeholder="Alt text (e.g. Front view)"
                            className="w-full text-xs border border-[#D6DACB] rounded px-2 py-1 text-[#1C1C1A] outline-none"
                          />
                        ) : (
                          <>
                            <div className="text-xs font-semibold text-[#1C1C1A] truncate">
                              {item.altText || `View ${idx + 1}`}
                            </div>
                            <button
                              type="button"
                              onClick={() => setEditingAltId(item.id)}
                              className="text-[11px] text-[#72776B] hover:text-[#1C1C1A] cursor-pointer"
                            >
                              Edit alt text ·{" "}
                              <span className="font-mono text-[10px]">
                                {getFileNameFromUrl(item.imageUrl)}
                              </span>
                            </button>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveImage(idx, idx - 1)}
                          aria-label="Move image up"
                          className="p-1.5 text-[#72776B] hover:text-[#1C1C1A] disabled:opacity-30 cursor-pointer"
                        >
                          <Icon icon="lucide:arrow-up" width={14} height={14} />
                        </button>
                        <button
                          type="button"
                          disabled={idx === gallery.length - 1}
                          onClick={() => handleMoveImage(idx, idx + 1)}
                          aria-label="Move image down"
                          className="p-1.5 text-[#72776B] hover:text-[#1C1C1A] disabled:opacity-30 cursor-pointer"
                        >
                          <Icon icon="lucide:arrow-down" width={14} height={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(item.id)}
                          aria-label="Remove image"
                          className="p-1.5 text-[#72776B] hover:text-[#A44236] cursor-pointer"
                        >
                          <Icon icon="lucide:trash-2" width={15} height={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Card 03: Attributes / Watch Specifications */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E4DD] flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                  03 — ATTRIBUTES
                </div>
                <h2 className="text-base font-bold text-[#1C1C1A] mt-0.5">
                  Watch Specifications
                </h2>
              </div>
              <p className="text-xs text-[#72776B]">
                Technical details help customers compare.
              </p>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={microLabelCls}>
                    DISPLAY <span className="text-[#B84A39]">*</span>
                  </label>
                  <select
                    name="display"
                    value={formData.display}
                    onChange={handleFieldChange}
                    className={fieldInputCls}
                  >
                    {mergeSelectOptions(DISPLAY_OPTIONS, formData.display).map(
                      (opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className={microLabelCls}>
                    MOVEMENT <span className="text-[#B84A39]">*</span>
                  </label>
                  <select
                    name="movement"
                    value={formData.movement}
                    onChange={handleFieldChange}
                    className={fieldInputCls}
                  >
                    {mergeSelectOptions(MOVEMENT_OPTIONS, formData.movement).map(
                      (opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className={microLabelCls}>
                    STRAP MATERIAL <span className="text-[#B84A39]">*</span>
                  </label>
                  <select
                    name="strapMaterial"
                    value={formData.strapMaterial}
                    onChange={handleFieldChange}
                    className={fieldInputCls}
                  >
                    {mergeSelectOptions(
                      STRAP_OPTIONS,
                      formData.strapMaterial
                    ).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={microLabelCls}>
                    DIAL COLOUR <span className="text-[#B84A39]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#D6DACB] absolute left-3 shrink-0"
                      style={{ backgroundColor: getColorHex(formData.color) }}
                    />
                    <input
                      type="text"
                      name="color"
                      required
                      placeholder="e.g. Black, Midnight Blue"
                      value={formData.color}
                      onChange={handleFieldChange}
                      className={cn(fieldInputCls, "pl-9")}
                    />
                  </div>
                </div>
              </div>

              {/* Expandable Technical Specifications */}
              <div className="border-t border-[#E6E4DD] pt-4 mt-5">
                <button
                  type="button"
                  onClick={() => setTechSpecsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#1C1C1A]">
                      Technical specifications
                    </div>
                    <div className="text-[11px] text-[#72776B]">
                      Case, sizing, resistance and warranty
                    </div>
                  </div>
                  <Icon
                    icon={
                      techSpecsOpen
                        ? "lucide:chevron-up"
                        : "lucide:chevron-down"
                    }
                    className="w-4 h-4 text-[#72776B]"
                  />
                </button>

                {techSpecsOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className={microLabelCls}>CASE MATERIAL</label>
                      <input
                        type="text"
                        name="caseMaterial"
                        placeholder="e.g. Stainless Steel"
                        value={formData.caseMaterial}
                        onChange={handleFieldChange}
                        className={fieldInputCls}
                      />
                    </div>

                    <div>
                      <label className={microLabelCls}>CASE SIZE</label>
                      <div className="relative flex items-center">
                        <input
                          type="number"
                          name="caseSizeMm"
                          min="1"
                          step="0.5"
                          placeholder="e.g. 44"
                          value={formData.caseSizeMm}
                          onChange={handleFieldChange}
                          className={cn(fieldInputCls, "pr-11")}
                        />
                        <span className="absolute right-3 font-mono text-[11px] text-[#72776B] pointer-events-none">
                          mm
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className={microLabelCls}>WATER RESISTANCE</label>
                      <select
                        name="waterResistance"
                        value={formData.waterResistance}
                        onChange={handleFieldChange}
                        className={fieldInputCls}
                      >
                        <option value="">Not specified</option>
                        {mergeSelectOptions(
                          WATER_RESISTANCE_OPTIONS.filter(Boolean),
                          formData.waterResistance
                        ).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={microLabelCls}>WARRANTY</label>
                      <div className="relative flex items-center">
                        <input
                          type="number"
                          name="warrantyMonths"
                          min="0"
                          placeholder="e.g. 24"
                          value={formData.warrantyMonths}
                          onChange={handleFieldChange}
                          className={cn(fieldInputCls, "pr-16")}
                        />
                        <span className="absolute right-3 font-mono text-[11px] text-[#72776B] pointer-events-none">
                          months
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Card 04: Commerce / Pricing & Tax */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E4DD] flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                  04 — COMMERCE
                </div>
                <h2 className="text-base font-bold text-[#1C1C1A] mt-0.5">
                  Pricing &amp; Tax
                </h2>
              </div>
              <p className="text-xs text-[#72776B]">
                Set retail price and applicable tax.
              </p>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={microLabelCls}>
                  MRP / BASE PRICE <span className="text-[#B84A39]">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-xs font-medium text-[#72776B] pointer-events-none">
                    ₹
                  </span>
                  <input
                    type="number"
                    name="price"
                    required
                    min="1"
                    step="any"
                    placeholder="28900"
                    value={formData.price}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "pl-7 font-mono")}
                  />
                </div>
              </div>

              <div>
                <label className={microLabelCls}>DISCOUNT / SALE PRICE</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-xs font-medium text-[#72776B] pointer-events-none">
                    ₹
                  </span>
                  <input
                    type="number"
                    name="discountPrice"
                    min="0"
                    step="any"
                    placeholder="24900"
                    value={formData.discountPrice}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "pl-7 font-mono")}
                  />
                </div>
                <p className="text-[11px] text-[#8B8F83] mt-1">
                  Leave empty if no discount
                </p>
              </div>

              <div>
                <label className={microLabelCls}>DISCOUNT</label>
                <div className="relative flex items-center">
                  <input
                    type="number"
                    name="discountPercent"
                    min="0"
                    max="99"
                    step="1"
                    placeholder="0"
                    value={formData.discountPercent}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "pr-8 font-mono")}
                  />
                  <span className="absolute right-3 font-mono text-xs text-[#72776B] pointer-events-none">
                    %
                  </span>
                </div>
              </div>

              <div>
                <label className={microLabelCls}>GST</label>
                <div className="relative flex items-center">
                  <input
                    type="number"
                    name="gstRate"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.gstRate}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "pr-8 font-mono")}
                  />
                  <span className="absolute right-3 font-mono text-xs text-[#72776B] pointer-events-none">
                    %
                  </span>
                </div>
              </div>
            </div>

            {/* Effective Selling Price Footer Bar */}
            <div className="bg-[#FAF9F5] border-t border-[#E6E4DD] px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="text-[11px] text-[#72776B]">
                  Effective selling price
                </div>
                <div className="text-xl font-bold text-[#1C1C1A] tracking-tight">
                  {formatMoney(effectivePrice)}
                </div>
              </div>

              {hasDiscount && discountPct > 0 && (
                <span className="bg-[#D9F154] text-[#1C1C1A] font-mono text-[10px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-[4px]">
                  {discountPct}% OFF — GOOD DEAL
                </span>
              )}

              <div className="text-xs text-[#72776B]">
                {gstNum > 0
                  ? `Price includes ${gstNum}% GST`
                  : "GST 0% (no extra GST)"}
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Sidebar & Live Preview */}
        <div className="space-y-6 xl:sticky xl:top-24">
          {/* Sidebar Card 1: Organization */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E6E4DD]">
              <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                CATALOGUE
              </div>
              <h2 className="text-sm font-bold text-[#1C1C1A] mt-0.5">
                Organization
              </h2>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className={microLabelCls}>BRAND</label>
                <select
                  name="brandId"
                  value={formData.brandId}
                  onChange={handleFieldChange}
                  className={fieldInputCls}
                >
                  <option value="">Select Brand</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={microLabelCls}>CATEGORY</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleFieldChange}
                  className={fieldInputCls}
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <Link
                href={AppRoutes.AdminBrands}
                className="bg-[#F4F3EC] hover:bg-[#ECEAE0] rounded-[6px] px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#72776B]">
                    COLLECTION
                  </div>
                  <div className="text-xs font-semibold text-[#1C1C1A] truncate">
                    {selectedBrandName} · {selectedCategoryName}
                  </div>
                </div>
                <span className="text-xs text-[#72776B] shrink-0">↗</span>
              </Link>
            </div>
          </section>

          {/* Sidebar Card 2: Stock & Inventory */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E6E4DD]">
              <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                STOCK
              </div>
              <h2 className="text-sm font-bold text-[#1C1C1A] mt-0.5">
                Inventory &amp; Availability
              </h2>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 items-end">
                <div>
                  <label className={microLabelCls}>STOCK QUANTITY</label>
                  <input
                    type="number"
                    name="stockQuantity"
                    min="0"
                    value={formData.stockQuantity}
                    onChange={handleFieldChange}
                    className={cn(fieldInputCls, "font-mono")}
                  />
                </div>

                <div>
                  <label className={microLabelCls}>STATUS</label>
                  <div
                    className={cn(
                      "w-full h-[38px] rounded-[6px] px-3 flex items-center gap-2 text-xs font-semibold",
                      computedStockStatus === "in_stock"
                        ? "bg-[#EAF3DF] text-[#4C6B28]"
                        : computedStockStatus === "low_stock"
                          ? "bg-[#FFF0DD] text-[#9A631D]"
                          : "bg-[#FBEAEA] text-[#A44236]"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        computedStockStatus === "in_stock"
                          ? "bg-[#648239]"
                          : computedStockStatus === "low_stock"
                            ? "bg-[#C7831D]"
                            : "bg-[#A44236]"
                      )}
                    />
                    <span>
                      {computedStockStatus === "in_stock"
                        ? "In Stock"
                        : computedStockStatus === "low_stock"
                          ? "Low Stock"
                          : "Out of Stock"}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className={microLabelCls}>LOW STOCK ALERT THRESHOLD</label>
                <input
                  type="number"
                  name="lowStockThreshold"
                  min="0"
                  value={formData.lowStockThreshold}
                  onChange={handleFieldChange}
                  className={cn(fieldInputCls, "font-mono")}
                />
                <p className="text-[11px] text-[#8B8F83] mt-1">
                  We&apos;ll alert you when stock reaches this number.
                </p>
              </div>
            </div>
          </section>

          {/* Sidebar Card 3: Visibility / Merchandising */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E6E4DD]">
              <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                VISIBILITY
              </div>
              <h2 className="text-sm font-bold text-[#1C1C1A] mt-0.5">
                Merchandising &amp; Status
              </h2>
            </div>

            <div className="p-5 divide-y divide-[#E6E4DD]">
              <ToggleSwitch
                checked={formData.isActive}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, isActive: val }))
                }
                label="Active on Storefront"
                description="Visible and available to purchase"
              />
              <ToggleSwitch
                checked={formData.isNewArrival}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, isNewArrival: val }))
                }
                label="Mark as New Arrival"
                description="Show in the latest collection"
              />
              <ToggleSwitch
                checked={formData.isFeatured}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, isFeatured: val }))
                }
                label="Featured Watch"
                description="Promote in curated placements"
              />
            </div>
          </section>

          {/* Sidebar Card 4: Live Preview */}
          <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E6E4DD]">
              <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
                LIVE PREVIEW
              </div>
              <h2 className="text-sm font-bold text-[#1C1C1A] mt-0.5">
                Storefront Card
              </h2>
            </div>

            <div className="p-5">
              <div className="border border-[#E6E4DD] rounded-[8px] overflow-hidden bg-white">
                <div className="bg-[#F4F3EC] p-4 relative h-[210px] flex items-center justify-center">
                  <span
                    className={cn(
                      "absolute top-3 left-3 font-mono text-[9px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded-[3px]",
                      stockNum === 0
                        ? "bg-[#FBEAEA] text-[#A44236]"
                        : hasDiscount
                          ? "bg-[#D9F154] text-[#1C1C1A]"
                          : "bg-[#1C1C1A] text-white"
                    )}
                  >
                    {stockNum === 0
                      ? "SOLD OUT"
                      : hasDiscount
                        ? "GOOD DEAL"
                        : formData.isNewArrival
                          ? "NEW ARRIVAL"
                          : "THE EDIT"}
                  </span>

                  <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 text-[#1C1C1A] flex items-center justify-center shadow-2xs">
                    <Icon icon="mdi:heart-outline" width={15} height={15} />
                  </span>

                  {primaryGalleryItem ? (
                    <div className="w-40 h-40 rounded-[4px] bg-[#E5E6D8] flex items-center justify-center p-3">
                      <Img
                        src={primaryGalleryItem.imageUrl}
                        alt={formData.title || "Watch preview"}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                  ) : (
                    <Icon
                      icon="mdi:watch"
                      className="w-12 h-12 text-[#B0B4A8]"
                    />
                  )}
                </div>

                <div className="p-4">
                  <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#72776B]">
                    {selectedBrandName} · {selectedCategoryName}
                  </div>
                  <div className="text-sm font-bold text-[#1C1C1A] mt-1 truncate">
                    {formData.title.trim() || "Watch title preview"}
                  </div>
                  <div className="flex items-baseline gap-2 mt-2 flex-wrap">
                    <span className="text-sm font-bold text-[#1C1C1A]">
                      {formatMoney(effectivePrice)}
                    </span>
                    {hasDiscount && (
                      <del className="text-xs text-[#8B8F83]">
                        {formatMoney(mrpNum)}
                      </del>
                    )}
                  </div>
                  <div className="text-[11px] text-[#72776B] mt-1">
                    {gstNum > 0
                      ? `Includes ${gstNum}% GST`
                      : "Inclusive of all taxes"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#72776B] mt-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#648239]" />
                <span>Preview updates as you edit</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
};

export default ProductEditor;
