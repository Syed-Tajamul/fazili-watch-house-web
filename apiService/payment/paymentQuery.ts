"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getStoredAuthToken } from "@/services/axiosService";
import { Order_Query_Key } from "@/apiService/order/orderQuery";
import paymentAPI from "./paymentAPI";
import type { ICreatePaymentDTO, IVerifyPaymentDTO } from "./paymentTypes";

export enum Payment_Query_Key {
  Payment = "payment",
  OrderPayments = "order-payments",
}

const useQueryGetOrderPayments = (orderId: number | string) =>
  useQuery({
    queryKey: [Payment_Query_Key.OrderPayments, orderId],
    queryFn: () => paymentAPI.getOrderPayments(orderId),
    enabled:
      Boolean(orderId) &&
      typeof window !== "undefined" &&
      Boolean(getStoredAuthToken()),
  });

const useMutationCreatePayment = () =>
  useMutation({
    mutationFn: (payload: ICreatePaymentDTO) => paymentAPI.createPayment(payload),
  });

const useMutationVerifyPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IVerifyPaymentDTO) =>
      paymentAPI.verifyPayment(payload),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: [Order_Query_Key.Orders] });
      if (res.data?.order?.id) {
        queryClient.invalidateQueries({
          queryKey: [Order_Query_Key.Order, res.data.order.id],
        });
        queryClient.invalidateQueries({
          queryKey: [Order_Query_Key.Order, res.data.order.uuid],
        });
        queryClient.invalidateQueries({
          queryKey: [Payment_Query_Key.OrderPayments, res.data.order.id],
        });
      }
    },
  });
};

export default {
  useQueryGetOrderPayments,
  useMutationCreatePayment,
  useMutationVerifyPayment,
};

