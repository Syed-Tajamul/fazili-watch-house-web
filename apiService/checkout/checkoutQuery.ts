"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import { getStoredAuthToken } from "@/services/axiosService";
import checkoutAPI from "./checkoutAPI";
import type { ICheckoutRequestDTO } from "./checkoutTypes";

export enum Checkout_Query_Key {
  Preview = "checkout-preview",
}

const useQueryCheckoutPreview = (
  payload: ICheckoutRequestDTO,
  enabled = true
) =>
  useQuery({
    queryKey: [
      Checkout_Query_Key.Preview,
      payload.addressId ?? null,
      payload.couponCode ?? null,
    ],
    queryFn: () => checkoutAPI.preview(payload),
    enabled:
      enabled &&
      typeof window !== "undefined" &&
      Boolean(getStoredAuthToken()),
    retry: false,
  });

const useMutationCheckoutValidate = () =>
  useMutation({
    mutationFn: (payload: ICheckoutRequestDTO) => checkoutAPI.validate(payload),
  });

export default {
  useQueryCheckoutPreview,
  useMutationCheckoutValidate,
};

