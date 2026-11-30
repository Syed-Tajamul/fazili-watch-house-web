import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import type {
  IAddToCartDTO,
  IBackendCart,
  ISyncCartDTO,
  IUpdateCartItemDTO,
} from "./cartTypes";

const getCart = async () =>
  (await apiClient.get<TApiSuccessResponse<IBackendCart>>("/cart")).data;

const addItem = async (payload: IAddToCartDTO) =>
  (await apiClient.post<TApiSuccessResponse<IBackendCart>>("/cart", payload))
    .data;

const syncCart = async (payload: ISyncCartDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<IBackendCart>>(
      "/cart/sync",
      payload
    )
  ).data;

const updateItem = async ({ id, quantity }: IUpdateCartItemDTO) =>
  (
    await apiClient.patch<TApiSuccessResponse<IBackendCart>>(`/cart/${id}`, {
      quantity,
    })
  ).data;

const removeItem = async (id: number | string) =>
  (await apiClient.delete<TApiSuccessResponse<IBackendCart>>(`/cart/${id}`))
    .data;

const clearCart = async () =>
  (await apiClient.delete<TApiSuccessResponse>("/cart")).data;

export default {
  getCart,
  addItem,
  syncCart,
  updateItem,
  removeItem,
  clearCart,
};
