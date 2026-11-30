import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import type {
  IAddress,
  ICreateAddressDTO,
  IUpdateAddressDTO,
} from "./addressTypes";

const getAll = async () =>
  (
    await apiClient.get<TApiSuccessResponse<{ addresses: IAddress[] }>>(
      "/addresses"
    )
  ).data;

const getById = async (id: number | string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ address: IAddress }>>(
      `/addresses/${id}`
    )
  ).data;

const create = async (payload: ICreateAddressDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ address: IAddress }>>(
      "/addresses",
      payload
    )
  ).data;

const update = async (id: number | string, payload: IUpdateAddressDTO) =>
  (
    await apiClient.patch<TApiSuccessResponse<{ address: IAddress }>>(
      `/addresses/${id}`,
      payload
    )
  ).data;

const setDefault = async (id: number | string) =>
  (
    await apiClient.patch<TApiSuccessResponse<{ address: IAddress }>>(
      `/addresses/${id}/default`
    )
  ).data;

const destroy = async (id: number | string) =>
  (await apiClient.delete<TApiSuccessResponse>(`/addresses/${id}`)).data;

export default {
  getAll,
  getById,
  create,
  update,
  setDefault,
  destroy,
};
