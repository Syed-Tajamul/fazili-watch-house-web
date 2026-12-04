import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import { buildQueryString } from "@/apiService/utils";
import type {
  IOrder,
  IOrderPagination,
  IPlaceOrderDTO,
  OrderStatus,
} from "./orderTypes";

const placeOrder = async (payload: IPlaceOrderDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ order: IOrder }>>(
      "/orders",
      payload
    )
  ).data;

const getMyOrders = async (params?: {
  page?: number;
  limit?: number;
  status?: OrderStatus;
}) =>
  (
    await apiClient.get<
      TApiSuccessResponse<{ orders: IOrder[]; pagination: IOrderPagination }>
    >(`/orders${buildQueryString(params)}`)
  ).data;

const getMyOrderById = async (id: number | string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ order: IOrder }>>(
      `/orders/${id}`
    )
  ).data;

const cancelMyOrder = async (id: number | string, reason?: string) =>
  (
    await apiClient.patch<TApiSuccessResponse<{ order: IOrder }>>(
      `/orders/${id}/cancel`,
      reason ? { reason } : {}
    )
  ).data;

export default {
  placeOrder,
  getMyOrders,
  getMyOrderById,
  cancelMyOrder,
};

