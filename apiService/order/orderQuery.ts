"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getStoredAuthToken } from "@/services/axiosService";
import { Cart_Query_Key } from "@/apiService/cart/cartQuery";
import orderAPI from "./orderAPI";
import type { IPlaceOrderDTO, OrderStatus } from "./orderTypes";

export enum Order_Query_Key {
  Orders = "orders",
  Order = "order",
}

const useQueryGetMyOrders = (params?: {
  page?: number;
  limit?: number;
  status?: OrderStatus;
}) =>
  useQuery({
    queryKey: [Order_Query_Key.Orders, params ?? null],
    queryFn: () => orderAPI.getMyOrders(params),
    enabled: typeof window !== "undefined" && Boolean(getStoredAuthToken()),
  });

const useQueryGetMyOrderById = (id: number | string) =>
  useQuery({
    queryKey: [Order_Query_Key.Order, id],
    queryFn: () => orderAPI.getMyOrderById(id),
    enabled:
      Boolean(id) &&
      typeof window !== "undefined" &&
      Boolean(getStoredAuthToken()),
  });

const useMutationPlaceOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IPlaceOrderDTO) => orderAPI.placeOrder(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Order_Query_Key.Orders] });
      queryClient.invalidateQueries({ queryKey: [Cart_Query_Key.Cart] });
    },
  });
};

const useMutationCancelOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: number | string; reason?: string }) =>
      orderAPI.cancelMyOrder(id, reason),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [Order_Query_Key.Orders] });
      queryClient.invalidateQueries({
        queryKey: [Order_Query_Key.Order, variables.id],
      });
    },
  });
};

export default {
  useQueryGetMyOrders,
  useQueryGetMyOrderById,
  useMutationPlaceOrder,
  useMutationCancelOrder,
};

