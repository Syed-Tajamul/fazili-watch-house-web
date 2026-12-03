export enum WishlistEndpoint {
  Base = "/wishlist",
}

export enum WishlistAction {
  Add = "add",
  Remove = "remove",
  Clear = "clear",
}

export enum WishlistStockStatus {
  InStock = "in_stock",
  LowStock = "low_stock",
  OutOfStock = "out_of_stock",
}

export interface IWishlistItem {
  id: number;
  uuid?: string;
  productId: number;
  product?: {
    id: number;
    uuid: string;
    title: string;
    price: number;
    discountPrice?: number | null;
    stockStatus?: WishlistStockStatus;
    primaryImage?:
      | {
          imageUrl: string;
          altText?: string | null;
        }
      | string
      | null;
  };
}

export interface IWishlistResponse {
  items: IWishlistItem[];
  total: number;
}

export interface IAddToWishlistDTO {
  productId?: number | string;
  productUuid?: string;
}
