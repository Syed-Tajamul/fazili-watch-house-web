"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ISearchSortFilter } from "@/apiService/utils";
import categoryAPI from "./categoryAPI";
import type { ICreateCategoryDTO, IUpdateCategoryDTO } from "./categoryTypes";

export enum Category_Query_Key {
  Categories = "categories",
  Category = "category",
  AdminCategories = "admin-categories",
}

const useQueryGetCategories = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [Category_Query_Key.Categories, params],
    queryFn: () => categoryAPI.getPublicList(params),
  });

const useQueryGetCategoryBySlug = (slug: string) =>
  useQuery({
    queryKey: [Category_Query_Key.Category, slug],
    queryFn: () => categoryAPI.getPublicBySlug(slug),
    enabled: Boolean(slug),
  });

const useQueryGetAdminCategories = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [Category_Query_Key.AdminCategories, params],
    queryFn: () => categoryAPI.getAdminList(params),
  });

const useQueryGetAdminCategory = (uuid: string) =>
  useQuery({
    queryKey: [Category_Query_Key.AdminCategories, uuid],
    queryFn: () => categoryAPI.getAdminByUuid(uuid),
    enabled: Boolean(uuid),
  });

const useMutationCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ICreateCategoryDTO) => categoryAPI.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Category_Query_Key.Categories],
      });
      queryClient.invalidateQueries({
        queryKey: [Category_Query_Key.AdminCategories],
      });
    },
  });
};

const useMutationUpdateCategory = (uuid: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IUpdateCategoryDTO) =>
      categoryAPI.update(uuid, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Category_Query_Key.Categories],
      });
      queryClient.invalidateQueries({
        queryKey: [Category_Query_Key.AdminCategories],
      });
    },
  });
};

const useMutationDestroyCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (uuid: string) => categoryAPI.destroy(uuid),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Category_Query_Key.Categories],
      });
      queryClient.invalidateQueries({
        queryKey: [Category_Query_Key.AdminCategories],
      });
    },
  });
};

export default {
  useQueryGetCategories,
  useQueryGetCategoryBySlug,
  useQueryGetAdminCategories,
  useQueryGetAdminCategory,
  useMutationCreateCategory,
  useMutationUpdateCategory,
  useMutationDestroyCategory,
};
