export interface IBackendCartItem {
  id: number;
  uuid: string;
  productId: number;
  quantity: number;
  lineTotal: number;
  product: {
    id: number;
    uuid: string;
    title: string;
    price: number;
    discountPrice?: number | null;
    stockQuantity: number;
    primaryImage?: string | null;
  };
}

export interface IBackendCart {
  items: IBackendCartItem[];
  summary: {
    itemCount: number;
    subtotal: number;
    savings: number;
    total: number;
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
