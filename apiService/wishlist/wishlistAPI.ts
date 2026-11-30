import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import {
  WishlistEndpoint,
  type IAddToWishlistDTO,
  type IWishlistItem,
  type IWishlistResponse,
} from "./wishlistTypes";

const getWishlist = async () =>
  (
    await apiClient.get<TApiSuccessResponse<IWishlistResponse>>(
      WishlistEndpoint.Base
    )
  ).data;

const addItem = async (payload: IAddToWishlistDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ item: IWishlistItem }>>(
      WishlistEndpoint.Base,
      payload
    )
  ).data;

const removeItem = async (productId: number | string) =>
  (
    await apiClient.delete<TApiSuccessResponse>(
      `${WishlistEndpoint.Base}/${productId}`
    )
  ).data;

const clearWishlist = async () =>
  (
    await apiClient.delete<TApiSuccessResponse<{ clearedCount: number }>>(
      WishlistEndpoint.Base
    )
  ).data;

export default {
  getWishlist,
  addItem,
  removeItem,
  clearWishlist,
};
