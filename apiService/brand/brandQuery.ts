"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ISearchSortFilter } from "@/apiService/utils";
import brandAPI from "./brandAPI";
import type { ICreateBrandDTO, IUpdateBrandDTO } from "./brandTypes";

export enum Brand_Query_Key {
  Brands = "brands",
  Brand = "brand",
  AdminBrands = "admin-brands",
}

const useQueryGetBrands = (search?: string) =>
  useQuery({
    queryKey: [Brand_Query_Key.Brands, search],
    queryFn: () => brandAPI.getPublicList(search),
  });

const useQueryGetBrand = (uuid: string) =>
  useQuery({
    queryKey: [Brand_Query_Key.Brand, uuid],
    queryFn: () => brandAPI.getPublicByUuid(uuid),
    enabled: Boolean(uuid),
  });

const useQueryGetAdminBrands = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [Brand_Query_Key.AdminBrands, params],
    queryFn: () => brandAPI.getAdminList(params),
  });

const useQueryGetAdminBrand = (uuid: string) =>
  useQuery({
    queryKey: [Brand_Query_Key.AdminBrands, uuid],
    queryFn: () => brandAPI.getAdminByUuid(uuid),
    enabled: Boolean(uuid),
  });

const useMutationCreateBrand = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ICreateBrandDTO) => brandAPI.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Brand_Query_Key.Brands] });
      queryClient.invalidateQueries({ queryKey: [Brand_Query_Key.AdminBrands] });
    },
  });
};

const useMutationUpdateBrand = (uuid: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IUpdateBrandDTO) => brandAPI.update(uuid, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Brand_Query_Key.Brands] });
      queryClient.invalidateQueries({ queryKey: [Brand_Query_Key.AdminBrands] });
    },
  });
};

const useMutationDestroyBrand = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (uuid: string) => brandAPI.destroy(uuid),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Brand_Query_Key.Brands] });
      queryClient.invalidateQueries({ queryKey: [Brand_Query_Key.AdminBrands] });
    },
  });
};

export default {
  useQueryGetBrands,
  useQueryGetBrand,
  useQueryGetAdminBrands,
  useQueryGetAdminBrand,
  useMutationCreateBrand,
  useMutationUpdateBrand,
  useMutationDestroyBrand,
};
