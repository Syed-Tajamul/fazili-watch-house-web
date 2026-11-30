"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getStoredAuthToken } from "@/services/axiosService";
import wishlistAPI from "./wishlistAPI";
import type { IAddToWishlistDTO } from "./wishlistTypes";

export enum Wishlist_Query_Key {
  Wishlist = "wishlist",
  AddItem = "wishlist-add",
  RemoveItem = "wishlist-remove",
  Clear = "wishlist-clear",
}

const useQueryGetWishlist = () =>
  useQuery({
    queryKey: [Wishlist_Query_Key.Wishlist],
    queryFn: () => wishlistAPI.getWishlist(),
    enabled: typeof window !== "undefined" && Boolean(getStoredAuthToken()),
  });

const useMutationAddWishlistItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [Wishlist_Query_Key.AddItem],
    mutationFn: (payload: IAddToWishlistDTO) => wishlistAPI.addItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Wishlist_Query_Key.Wishlist],
      });
    },
  });
};

const useMutationRemoveWishlistItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [Wishlist_Query_Key.RemoveItem],
    mutationFn: (productId: number | string) =>
      wishlistAPI.removeItem(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Wishlist_Query_Key.Wishlist],
      });
    },
  });
};

const useMutationClearWishlist = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [Wishlist_Query_Key.Clear],
    mutationFn: () => wishlistAPI.clearWishlist(),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Wishlist_Query_Key.Wishlist],
      });
    },
  });
};

export default {
  useQueryGetWishlist,
  useMutationAddWishlistItem,
  useMutationRemoveWishlistItem,
  useMutationClearWishlist,
};
