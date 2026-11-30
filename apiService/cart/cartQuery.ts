"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getStoredAuthToken } from "@/services/axiosService";
import cartAPI from "./cartAPI";
import type {
  IAddToCartDTO,
  ISyncCartDTO,
  IUpdateCartItemDTO,
} from "./cartTypes";

export enum Cart_Query_Key {
  Cart = "cart",
}

const useQueryGetCart = () =>
  useQuery({
    queryKey: [Cart_Query_Key.Cart],
    queryFn: () => cartAPI.getCart(),
    enabled: typeof window !== "undefined" && Boolean(getStoredAuthToken()),
  });

const useMutationAddCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IAddToCartDTO) => cartAPI.addItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Cart_Query_Key.Cart] });
    },
  });
};

const useMutationSyncCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ISyncCartDTO) => cartAPI.syncCart(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Cart_Query_Key.Cart] });
    },
  });
};

const useMutationUpdateCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IUpdateCartItemDTO) => cartAPI.updateItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Cart_Query_Key.Cart] });
    },
  });
};

const useMutationRemoveCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => cartAPI.removeItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Cart_Query_Key.Cart] });
    },
  });
};

const useMutationClearCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => cartAPI.clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Cart_Query_Key.Cart] });
    },
  });
};

export default {
  useQueryGetCart,
  useMutationAddCartItem,
  useMutationSyncCart,
  useMutationUpdateCartItem,
  useMutationRemoveCartItem,
  useMutationClearCart,
};
