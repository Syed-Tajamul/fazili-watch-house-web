export interface IProductImage {
  id: number;
  uuid?: string;
  imageUrl: string;
  altText?: string | null;
  isPrimary?: boolean;
  sortOrder?: number;
}

export interface IBackendProduct {
  id: number;
  uuid: string;
  categoryId?: number | null;
  brandId?: number | null;
  sku?: string | null;
  title: string;
  description: string;
  price: number;
  discountPrice?: number | null;
  discountPercent?: number | null;
  gstRate?: number;
  gstAmount?: number;
  model: string;
  display: string;
  color: string;
  movement: string;
  strapMaterial: string;
  stockQuantity: number;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  ratingAvg?: number | null;
  reviewCount?: number | null;
  isNewArrival: boolean;
  isFeatured: boolean;
  isActive: boolean;
  images?: IProductImage[];
  brand?: { id: number; uuid: string; name: string } | null;
  category?: { id: number; uuid: string; name: string; slug: string } | null;
}

export interface IProductDTO {
  uuid: string;
}

export interface ICreateProductDTO {
  title: string;
  description: string;
  price: number;
  model: string;
  display: string;
  color: string;
  movement: string;
  strapMaterial: string;
  stockQuantity?: number;
  discountPrice?: number | null;
  discountPercent?: number | null;
  gstRate?: number;
  categoryId?: number | null;
  brandId?: number | null;
  sku?: string | null;
  isNewArrival?: boolean;
  imageUrls?: string[];
}

export type IUpdateProductDTO = Partial<ICreateProductDTO>;
