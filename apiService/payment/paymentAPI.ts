import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import type {
  ICreatePaymentDTO,
  ICreatePaymentResponse,
  IPaymentRecord,
  IVerifyPaymentDTO,
  IVerifyPaymentResponse,
} from "./paymentTypes";

const createPayment = async (payload: ICreatePaymentDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<ICreatePaymentResponse>>(
      "/payments/create",
      payload
    )
  ).data;

const verifyPayment = async (payload: IVerifyPaymentDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<IVerifyPaymentResponse>>(
      "/payments/verify",
      payload
    )
  ).data;

const getById = async (id: number | string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ payment: IPaymentRecord }>>(
      `/payments/${id}`
    )
  ).data;

const getOrderPayments = async (orderId: number | string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ payments: IPaymentRecord[] }>>(
      `/orders/${orderId}/payments`
    )
  ).data;

export default {
  createPayment,
  verifyPayment,
  getById,
  getOrderPayments,
};

