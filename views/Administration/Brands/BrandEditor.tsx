"use client";

import React from "react";
import { Icon } from "@iconify/react";

import { BrandQuery } from "@/apiService";
import { Img } from "@/components/general/BaseComponents";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";
import {
  EditorCard,
  EditorHeaderBar,
  editorInputCls,
  editorLabelCls,
  EditorToggleRow,
} from "../shared/EditorUI";

export interface BrandEditorProps {
  isOpen?: boolean;
  onClose?: () => void;
  brandUuid?: string | null;
}

export const BrandEditor: React.FC<BrandEditorProps> = ({
  isOpen = true,
  onClose,
  brandUuid,
}) => {
  const { showToast } = useStore();
  const isEditMode = Boolean(brandUuid);

  const { data: brandDetailRes, isLoading: isLoadingBrand } =
    BrandQuery.useQueryGetAdminBrand(brandUuid || "");
  const createBrandMut = BrandQuery.useMutationCreateBrand();
  const updateBrandMut = BrandQuery.useMutationUpdateBrand(brandUuid || "");

  const [formData, setFormData] = React.useState({
    name: "",
    description: "",
    logoUrl: "",
    imageUrl: "",
    origin: "",
    tagline: "",
    isActive: true,
  });

  React.useEffect(() => {
    if (!isEditMode) {
      setFormData({
        name: "",
        description: "",
        logoUrl: "",
        imageUrl: "",
        origin: "",
        tagline: "",
        isActive: true,
      });
      return;
    }

    const remote = brandDetailRes?.data?.brand;
    if (!remote) return;

    const meta = (remote.meta ?? {}) as Record<string, unknown>;
    setFormData({
      name: remote.name || "",
      description: remote.description || "",
      logoUrl: remote.logoUrl || "",
      imageUrl: remote.imageUrl || "",
      origin: typeof meta.origin === "string" ? meta.origin : "",
      tagline: typeof meta.tagline === "string" ? meta.tagline : "",
      isActive: remote.isActive ?? true,
    });
  }, [isEditMode, brandDetailRes]);

  if (!isOpen) return null;

  if (isEditMode && isLoadingBrand) {
    return (
      <div className="space-y-6">
        <div className="h-16 rounded-[8px] bg-white border border-[#E6E4DD] animate-pulse" />
        <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-6">
          <div className="h-[420px] rounded-[10px] bg-white border border-[#E6E4DD] animate-pulse" />
          <div className="h-[420px] rounded-[10px] bg-white border border-[#E6E4DD] animate-pulse" />
        </div>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isSaving = createBrandMut.isPending || updateBrandMut.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast("Please enter a brand name.");
      return;
    }

    const existingMeta =
      isEditMode && brandDetailRes?.data?.brand?.meta
        ? { ...brandDetailRes.data.brand.meta }
        : {};
    const nextMeta: Record<string, unknown> = {
      ...existingMeta,
      ...(formData.origin.trim() ? { origin: formData.origin.trim() } : {}),
      ...(formData.tagline.trim() ? { tagline: formData.tagline.trim() } : {}),
    };

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      logoUrl: formData.logoUrl.trim() || null,
      imageUrl: formData.imageUrl.trim() || null,
      isActive: formData.isActive,
      meta: Object.keys(nextMeta).length > 0 ? nextMeta : null,
    };

    try {
      if (isEditMode && brandUuid) {
        await updateBrandMut.mutateAsync(payload);
        showToast(`Updated ${payload.name} successfully.`);
      } else {
        await createBrandMut.mutateAsync(payload);
        showToast(`Created ${payload.name} successfully.`);
      }
      onClose?.();
    } catch (err) {
      showToast(
        (err as { message?: string })?.message ||
          `Failed to ${isEditMode ? "update" : "create"} brand.`
      );
    }
  };

  const previewBanner = formData.imageUrl.trim();
  const previewLogo = formData.logoUrl.trim();

  return (
    <form onSubmit={handleSubmit} className="pb-12">
      <EditorHeaderBar
        sectionBreadcrumb="FAZLI WATCH HOUSE / BRANDS"
        modeLabel={isEditMode ? "EDIT BRAND" : "NEW BRAND"}
        title={
          formData.name.trim() ||
          (isEditMode ? "Edit Brand" : "Add New Brand")
        }
        isActive={formData.isActive}
        onBack={() => onClose?.()}
        previewHref={
          isEditMode && brandUuid
            ? buildRoute(AppRoutes.Brand, { id: brandUuid })
            : undefined
        }
        isSaving={isSaving}
        saveLabel="Save Brand"
      />

      <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-6 items-start">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          <EditorCard
            eyebrow="01 — CORE DETAILS"
            title="Brand Identity"
            subtitle="Heritage details shown on the brand showcase."
          >
            <div className="space-y-4">
              <div>
                <label className={editorLabelCls}>
                  BRAND NAME <span className="text-[#B84A39]">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={100}
                  placeholder="e.g. Citizen, Seiko, Titan"
                  value={formData.name}
                  onChange={handleChange}
                  className={editorInputCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={editorLabelCls}>ORIGIN / COUNTRY</label>
                  <input
                    type="text"
                    name="origin"
                    placeholder="e.g. Japan, Switzerland, India"
                    value={formData.origin}
                    onChange={handleChange}
                    className={editorInputCls}
                  />
                </div>
                <div>
                  <label className={editorLabelCls}>EDITORIAL TAGLINE</label>
                  <input
                    type="text"
                    name="tagline"
                    placeholder="e.g. Precision powered by light"
                    value={formData.tagline}
                    onChange={handleChange}
                    className={editorInputCls}
                  />
                </div>
              </div>

              <div>
                <label className={editorLabelCls}>BRAND DESCRIPTION</label>
                <div className="relative">
                  <textarea
                    name="description"
                    rows={4}
                    maxLength={500}
                    placeholder="Tell the brand's story, craftsmanship, and horology heritage..."
                    value={formData.description}
                    onChange={handleChange}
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
            eyebrow="02 — MEDIA"
            title="Brand Assets & Imagery"
            subtitle="Logo mark and editorial banner image."
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Brand Logo Well */}
              <div className="space-y-3">
                <div className="bg-[#F4F3EC] border border-[#E6E4DD] rounded-[8px] p-4 relative h-[180px] flex items-center justify-center">
                  <span className="absolute top-3 left-3 bg-[#1C1C1A] text-white font-mono text-[9px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-[4px]">
                    LOGO
                  </span>
                  {previewLogo ? (
                    <Img
                      src={previewLogo}
                      alt={`${formData.name || "Brand"} logo`}
                      className="max-h-[96px] max-w-[160px] object-contain"
                    />
                  ) : (
                    <div className="text-center">
                      <Icon
                        icon="lucide:badge-check"
                        className="w-7 h-7 text-[#9FA397] mx-auto mb-1.5"
                      />
                      <p className="text-[11px] text-[#72776B]">
                        Logo preview
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <label className={editorLabelCls}>BRAND LOGO URL</label>
                  <input
                    type="text"
                    name="logoUrl"
                    placeholder="/assets/brands/citizen-logo.png"
                    value={formData.logoUrl}
                    onChange={handleChange}
                    className={cn(editorInputCls, "font-mono")}
                  />
                </div>
              </div>

              {/* Editorial Banner Well */}
              <div className="space-y-3">
                <div className="bg-[#F4F3EC] border border-[#E6E4DD] rounded-[8px] p-4 relative h-[180px] flex items-center justify-center overflow-hidden">
                  <span className="absolute top-3 left-3 z-10 bg-[#1C1C1A] text-white font-mono text-[9px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-[4px]">
                    BANNER
                  </span>
                  {previewBanner ? (
                    <Img
                      src={previewBanner}
                      alt={`${formData.name || "Brand"} editorial banner`}
                      className="w-full h-full object-cover rounded-[4px]"
                    />
                  ) : (
                    <div className="text-center">
                      <Icon
                        icon="lucide:image"
                        className="w-7 h-7 text-[#9FA397] mx-auto mb-1.5"
                      />
                      <p className="text-[11px] text-[#72776B]">
                        Editorial banner preview
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <label className={editorLabelCls}>EDITORIAL IMAGE URL</label>
                  <input
                    type="text"
                    name="imageUrl"
                    placeholder="/assets/brands/citizen-editorial.webp"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    className={cn(editorInputCls, "font-mono")}
                  />
                </div>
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
                label="Active on Storefront"
                description="Show in brand navigation and product filters"
              />
            </div>
          </EditorCard>

          <EditorCard
            eyebrow="LIVE PREVIEW"
            title="Brand Showcase Card"
            compact
          >
            <div className="border border-[#E6E4DD] rounded-[8px] overflow-hidden bg-white">
              <div className="bg-[#242B23] relative h-[180px] flex items-center justify-center overflow-hidden">
                {previewBanner && (
                  <Img
                    src={previewBanner}
                    alt={formData.name || "Brand banner"}
                    className="absolute inset-0 w-full h-full object-cover opacity-70"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1A]/80 via-[#1C1C1A]/20 to-transparent" />
                <span
                  className={cn(
                    "absolute top-3 left-3 font-mono text-[9px] font-bold tracking-[0.12em] uppercase px-2 py-1 rounded-[3px]",
                    formData.isActive
                      ? "bg-[#D9F154] text-[#1C1C1A]"
                      : "bg-[#FDF3E1] text-[#8A5A12]"
                  )}
                >
                  {formData.isActive ? "ACTIVE BRAND" : "DRAFT"}
                </span>

                {previewLogo && (
                  <div className="relative z-10 bg-white/95 rounded-[4px] px-3 py-2 shadow-sm">
                    <Img
                      src={previewLogo}
                      alt={formData.name || "Logo"}
                      className="h-7 max-w-[110px] object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#72776B]">
                  {formData.origin.trim() || "OFFICIAL HOUSE PARTNER"}
                </div>
                <div className="text-base font-bold text-[#1C1C1A] mt-1 truncate">
                  {formData.name.trim() || "Brand name preview"}
                </div>
                {formData.tagline.trim() && (
                  <div className="text-xs font-medium text-[#54721E] mt-0.5 truncate">
                    {formData.tagline.trim()}
                  </div>
                )}
                <p className="text-[11px] text-[#72776B] mt-2 line-clamp-2 leading-relaxed">
                  {formData.description.trim() ||
                    "Heritage watchmaker details appear on the dedicated brand page."}
                </p>
              </div>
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

export default BrandEditor;
