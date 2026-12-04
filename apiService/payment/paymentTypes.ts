import type { IOrder, PaymentStatus } from "@/apiService/order/orderTypes";

export interface IPaymentRecord {
  id: number;
  uuid: string;
  orderId: number;
  userId: number;
  paymentGateway: string;
  gatewayOrderId: string | null;
  transactionId: string | null;
  idempotencyKey: string | null;
  paymentMethod: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  signatureVerified: boolean;
  failureReason: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ICreatePaymentDTO {
  orderId: number | string;
  idempotencyKey?: string;
}

export interface IRazorpayInitData {
  keyId: string;
  orderId: string;
  amount: number;
  currency: string;
  receipt: string | null;
}

export interface ICreatePaymentResponse {
  payment: IPaymentRecord;
  razorpay: IRazorpayInitData;
}

export interface IVerifyPaymentDTO {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface IVerifyPaymentResponse {
  payment: IPaymentRecord;
  order: IOrder;
  alreadyVerified: boolean;
}

