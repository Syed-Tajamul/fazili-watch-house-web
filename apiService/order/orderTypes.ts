export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface IOrderItem {
  id: number;
  orderId: number;
  productId: number;
  productTitle: string;
  quantity: number;
  unitPrice: number;
  discountAmount: number;
  taxAmount: number;
  totalPrice: number;
}

export interface IOrder {
  id: number;
  uuid: string;
  orderNumber: string;
  userId: number;
  addressId: number | null;
  couponId: number | null;
  currency: string;
  subtotal: number;
  discountAmount: number;
  shippingAmount: number;
  taxAmount: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  shippingFullName: string;
  shippingPhone: string;
  shippingAddress: string;
  notes: string | null;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  createdAt: string;
  updatedAt: string;
  items: IOrderItem[];
}

export interface IPlaceOrderDTO {
  addressId: number | string;
  paymentMethod?: string;
  couponCode?: string | null;
  notes?: string | null;
}

export interface IOrderPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

