import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import { apiQueryGenerator, type ISearchSortFilter } from "@/apiService/utils";
import type {
  ICreateReviewDTO,
  IReview,
  IReviewStats,
  IUpdateReviewDTO,
  ReviewStatus,
} from "./reviewTypes";

const getPublicReviews = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<
      TApiSuccessResponse<{ reviews: IReview[]; total?: number }>
    >(`/reviews${apiQueryGenerator(params)}`)
  ).data;

const getProductReviews = async (
  productId: string | number,
  params?: ISearchSortFilter
) =>
  (
    await apiClient.get<
      TApiSuccessResponse<{ reviews: IReview[]; stats?: IReviewStats }>
    >(`/products/${productId}/reviews${apiQueryGenerator(params)}`)
  ).data;

const getProductStats = async (productId: string | number) =>
  (
    await apiClient.get<TApiSuccessResponse<{ stats: IReviewStats }>>(
      `/products/${productId}/reviews/stats`
    )
  ).data;

const getMyReviews = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<TApiSuccessResponse<{ reviews: IReview[] }>>(
      `/reviews/me${apiQueryGenerator(params)}`
    )
  ).data;

const create = async (payload: ICreateReviewDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ review: IReview }>>(
      "/reviews",
      payload
    )
  ).data;

const createForProduct = async (
  productId: string | number,
  payload: Omit<ICreateReviewDTO, "productId" | "productUuid">
) =>
  (
    await apiClient.post<TApiSuccessResponse<{ review: IReview }>>(
      `/products/${productId}/reviews`,
      payload
    )
  ).data;

const update = async (id: string | number, payload: IUpdateReviewDTO) =>
  (
    await apiClient.patch<TApiSuccessResponse<{ review: IReview }>>(
      `/reviews/${id}`,
      payload
    )
  ).data;

const destroy = async (id: string | number) =>
  (await apiClient.delete<TApiSuccessResponse>(`/reviews/${id}`)).data;

const getAdminList = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<
      TApiSuccessResponse<{ reviews: IReview[]; total?: number }>
    >(`/admin/reviews${apiQueryGenerator(params)}`)
  ).data;

const updateStatus = async (id: string | number, status: ReviewStatus) =>
  (
    await apiClient.patch<TApiSuccessResponse<{ review: IReview }>>(
      `/admin/reviews/${id}/status`,
      { status }
    )
  ).data;

export default {
  getPublicReviews,
  getProductReviews,
  getProductStats,
  getMyReviews,
  create,
  createForProduct,
  update,
  destroy,
  getAdminList,
  updateStatus,
};
