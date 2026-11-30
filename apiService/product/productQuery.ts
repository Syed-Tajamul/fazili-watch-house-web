"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ISearchSortFilter } from "@/apiService/utils";
import productAPI from "./productAPI";
import type {
  ICreateProductDTO,
  IProductDTO,
  IUpdateProductDTO,
} from "./productTypes";

export enum Product_Query_Key {
  Products = "products",
  Product = "product",
  ProductImages = "product-images",
}

const useQueryGetAllProducts = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [Product_Query_Key.Products, params],
    queryFn: () => productAPI.getAll(params),
  });

const useQueryGetProduct = ({ uuid }: IProductDTO) =>
  useQuery({
    queryKey: [Product_Query_Key.Product, uuid],
    queryFn: () => productAPI.getProduct({ uuid }),
    enabled: Boolean(uuid),
  });

const useQueryGetProductImages = (productId: string | number) =>
  useQuery({
    queryKey: [Product_Query_Key.ProductImages, productId],
    queryFn: () => productAPI.getProductImages(productId),
    enabled: Boolean(productId),
  });

const useMutationAddProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (product: ICreateProductDTO) => productAPI.add(product),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Product_Query_Key.Products] });
    },
  });
};

const useMutationUpdateProduct = (uuid: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (product: IUpdateProductDTO) => productAPI.update(uuid, product),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Product_Query_Key.Products] });
      queryClient.invalidateQueries({
        queryKey: [Product_Query_Key.Product, uuid],
      });
    },
  });
};

const useMutationDestroyProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ uuid }: IProductDTO) => productAPI.destroy({ uuid }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Product_Query_Key.Products] });
    },
  });
};

export default {
  useQueryGetAllProducts,
  useQueryGetProduct,
  useQueryGetProductImages,
  useMutationAddProduct,
  useMutationUpdateProduct,
  useMutationDestroyProduct,
};
