import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import type { IBackendProduct } from "@/apiService/product/productTypes";
import { getFallbackWorldForKey } from "@/lib/brand-presets";

export interface WatchProduct {
  id: string;
  backendId: number;
  uuid: string;
  brandId?: number | null;
  categoryId?: number | null;
  brand: string;
  categoryName: string;
  name: string;
  model: string;
  image: string;
  images: string[];
  category: string;
  color: string;
  price: number;
  mrp: number;
  gstRate: number;
  gstAmount: number;
  stock: number;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  movement: string;
  strap: string;
  description: string;
  newArrival: boolean;
  ratingAvg: number;
  reviewCount: number;
}

export interface WatchBrand {
  id: string;
  backendId: number;
  uuid: string;
  name: string;
  description?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
  isActive: boolean;
  theme: "titan" | "fastrack" | "casio";
}

export const STORE_CONFIG = {
  shippingThreshold: 3000,
  shippingFee: 79,
  giftFee: 99,
  announcement: "Fazli Watch House — Free insured delivery on orders above ₹3,000.",
};

export function mapBackendBrand(brand: IBackendBrand): WatchBrand {
  return {
    id: brand.uuid,
    backendId: brand.id,
    uuid: brand.uuid,
    name: brand.name,
    description: brand.description ?? null,
    logoUrl: brand.logoUrl ?? null,
    imageUrl: brand.imageUrl ?? null,
    isActive: brand.isActive,
    theme: getFallbackWorldForKey(brand.name || brand.uuid),
  };
}

export function mapBackendProductToWatch(
  p: IBackendProduct,
  brandsById?: Map<number, IBackendBrand>,
  categoriesById?: Map<number, IBackendCategory>
): WatchProduct {
  const primary =
    p.images?.find((img) => img.isPrimary)?.imageUrl ||
    p.images?.[0]?.imageUrl ||
    "/assets/favicon.svg";
  const allImages = p.images?.length
    ? p.images.map((img) => img.imageUrl)
    : [primary];

  const effectivePrice =
    p.discountPrice && p.discountPrice > 0 ? p.discountPrice : p.price;

  const brandName =
    p.brand?.name ||
    (p.brandId ? brandsById?.get(p.brandId)?.name : undefined) ||
    "Fazli Watch House";

  const categoryName =
    p.category?.name ||
    (p.categoryId ? categoriesById?.get(p.categoryId)?.name : undefined) ||
    p.display;

  return {
    id: p.uuid,
    backendId: p.id,
    uuid: p.uuid,
    brandId: p.brandId,
    categoryId: p.categoryId,
    brand: brandName,
    categoryName,
    name: p.title,
    model: p.model,
    image: primary,
    images: allImages,
    category: p.display,
    color: p.color,
    price: effectivePrice,
    mrp: p.price,
    gstRate: p.gstRate ?? 0,
    gstAmount: p.gstAmount ?? 0,
    stock: p.stockQuantity,
    stockStatus: p.stockStatus,
    movement: p.movement,
    strap: p.strapMaterial,
    description: p.description,
    newArrival: p.isNewArrival,
    ratingAvg: p.ratingAvg ?? 0,
    reviewCount: p.reviewCount ?? 0,
  };
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: Number.isInteger(Number(value)) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export type Watch = WatchProduct;

export interface CartLineItem {
  cartItemId: number;
  productId: number;
  productUuid: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  qty: number;
  lineTotal: number;
}

export interface CartTotals {
  subtotal: number;
  savings: number;
  shipping: number;
  total: number;
  gstIncluded: number;
  gstRate: number | null;
}

