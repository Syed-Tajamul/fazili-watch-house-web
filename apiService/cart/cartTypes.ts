export interface IBackendCartItem {
  id: number;
  uuid: string;
  productId: number;
  quantity: number;
  lineTotal: number;
  gstRate?: number;
  gstAmount?: number;
  product: {
    id: number;
    uuid: string;
    title: string;
    price: number;
    discountPrice?: number | null;
    gstRate?: number;
    gstAmount?: number;
    stockQuantity: number;
    primaryImage?:
      | {
          imageUrl: string;
          altText?: string | null;
        }
      | string
      | null;
  };
}

export interface IBackendCart {
  items: IBackendCartItem[];
  summary: {
    itemCount?: number;
    itemsCount?: number;
    subtotal: number;
    savings: number;
    gstRate?: number | null;
    gstIncluded?: number;
    estimatedTax?: number;
    total?: number;
    grandTotal?: number;
  };
}

export interface IAddToCartDTO {
  productId?: number | string;
  productUuid?: string;
  quantity?: number;
}

export interface IUpdateCartItemDTO {
  id: number | string;
  quantity: number;
}

export interface ISyncCartDTO {
  items: IAddToCartDTO[];
}
