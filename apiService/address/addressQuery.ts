"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getStoredAuthToken } from "@/services/axiosService";
import addressAPI from "./addressAPI";
import type { ICreateAddressDTO, IUpdateAddressDTO } from "./addressTypes";

export enum Address_Query_Key {
  Addresses = "addresses",
  Address = "address",
}

const useQueryGetAddresses = () =>
  useQuery({
    queryKey: [Address_Query_Key.Addresses],
    queryFn: () => addressAPI.getAll(),
    enabled: typeof window !== "undefined" && Boolean(getStoredAuthToken()),
  });

const useQueryGetAddress = (id: number | string) =>
  useQuery({
    queryKey: [Address_Query_Key.Address, id],
    queryFn: () => addressAPI.getById(id),
    enabled:
      Boolean(id) &&
      typeof window !== "undefined" &&
      Boolean(getStoredAuthToken()),
  });

const useMutationCreateAddress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ICreateAddressDTO) => addressAPI.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Address_Query_Key.Addresses],
      });
    },
  });
};

const useMutationUpdateAddress = (id: number | string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IUpdateAddressDTO) => addressAPI.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Address_Query_Key.Addresses],
      });
    },
  });
};

const useMutationSetDefaultAddress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => addressAPI.setDefault(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Address_Query_Key.Addresses],
      });
    },
  });
};

const useMutationDeleteAddress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => addressAPI.destroy(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [Address_Query_Key.Addresses],
      });
    },
  });
};

export default {
  useQueryGetAddresses,
  useQueryGetAddress,
  useMutationCreateAddress,
  useMutationUpdateAddress,
  useMutationSetDefaultAddress,
  useMutationDeleteAddress,
};
