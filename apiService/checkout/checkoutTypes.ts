export interface ICheckoutRequestDTO {
  addressId?: number | string;
  couponCode?: string | null;
}

export interface ICheckoutItemBreakdown {
  product_id: string;
  productId: number;
  product_name: string;
  productName: string;
  unit_price: number;
  unitPrice: number;
  quantity: number;
  gstRate: number;
  taxAmount: number;
  total: number;
}

export interface ICheckoutPreview {
  subtotal: number;
  discount: number;
  shipping: number;
  taxAmount: number;
  gstIncluded: number;
  gstRate: number | null;
  total: number;
  items: ICheckoutItemBreakdown[];
  currency?: string;
  discount_breakdown?: {
    product_discount: number;
    coupon_discount: number;
  };
  address?: {
    id: number;
    uuid: string;
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2: string | null;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  coupon?: {
    id: number;
    code: string;
    discountType: string;
    discountValue: number;
    discountAmount: number;
  } | null;
}

export interface ICheckoutValidation {
  is_valid: boolean;
  address_valid: boolean;
  cart_valid: boolean;
  coupon_valid: boolean;
  stock_available: boolean;
  errors: string[];
}

