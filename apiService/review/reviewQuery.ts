"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ISearchSortFilter } from "@/apiService/utils";
import { getStoredAuthToken } from "@/services/axiosService";
import reviewAPI from "./reviewAPI";
import type {
  ICreateReviewDTO,
  IUpdateReviewDTO,
  ReviewStatus,
} from "./reviewTypes";

export enum Review_Query_Key {
  Reviews = "reviews",
  ProductReviews = "product-reviews",
  ProductReviewStats = "product-review-stats",
  MyReviews = "my-reviews",
  AdminReviews = "admin-reviews",
}

const useQueryGetReviews = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [Review_Query_Key.Reviews, params],
    queryFn: () => reviewAPI.getPublicReviews(params),
  });

const useQueryGetProductReviews = (
  productId: string | number,
  params?: ISearchSortFilter
) =>
  useQuery({
    queryKey: [Review_Query_Key.ProductReviews, productId, params],
    queryFn: () => reviewAPI.getProductReviews(productId, params),
    enabled: Boolean(productId),
  });

const useQueryGetProductStats = (productId: string | number) =>
  useQuery({
    queryKey: [Review_Query_Key.ProductReviewStats, productId],
    queryFn: () => reviewAPI.getProductStats(productId),
    enabled: Boolean(productId),
  });

const useQueryGetMyReviews = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [Review_Query_Key.MyReviews, params],
    queryFn: () => reviewAPI.getMyReviews(params),
    enabled: typeof window !== "undefined" && Boolean(getStoredAuthToken()),
  });

const useMutationCreateReview = (productId?: string | number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ICreateReviewDTO) => reviewAPI.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Review_Query_Key.Reviews] });
      if (productId) {
        queryClient.invalidateQueries({
          queryKey: [Review_Query_Key.ProductReviews, productId],
        });
        queryClient.invalidateQueries({
          queryKey: [Review_Query_Key.ProductReviewStats, productId],
        });
      }
    },
  });
};

const useMutationUpdateReview = (id: string | number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IUpdateReviewDTO) => reviewAPI.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Review_Query_Key.Reviews] });
      queryClient.invalidateQueries({ queryKey: [Review_Query_Key.MyReviews] });
    },
  });
};

const useMutationDeleteReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string | number) => reviewAPI.destroy(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Review_Query_Key.Reviews] });
      queryClient.invalidateQueries({ queryKey: [Review_Query_Key.MyReviews] });
    },
  });
};

const useQueryGetAdminReviews = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [Review_Query_Key.AdminReviews, params],
    queryFn: () => reviewAPI.getAdminList(params),
  });

const useMutationUpdateReviewStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string | number;
      status: ReviewStatus;
    }) => reviewAPI.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Review_Query_Key.AdminReviews],
      });
    },
  });
};

export default {
  useQueryGetReviews,
  useQueryGetProductReviews,
  useQueryGetProductStats,
  useQueryGetMyReviews,
  useMutationCreateReview,
  useMutationUpdateReview,
  useMutationDeleteReview,
  useQueryGetAdminReviews,
  useMutationUpdateReviewStatus,
};
