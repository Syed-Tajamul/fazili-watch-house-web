import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import { apiQueryGenerator, type ISearchSortFilter } from "@/apiService/utils";
import type {
  IBackendBrand,
  ICreateBrandDTO,
  IUpdateBrandDTO,
} from "./brandTypes";

const getPublicList = async (search?: string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ brands: IBackendBrand[] }>>(
      `/brands${apiQueryGenerator({ search })}`
    )
  ).data;

const getPublicByUuid = async (uuid: string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ brand: IBackendBrand }>>(
      `/brands/${uuid}`
    )
  ).data;

const getAdminList = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<
      TApiSuccessResponse<{ brands: IBackendBrand[]; total?: number }>
    >(`/admin/brands${apiQueryGenerator(params)}`)
  ).data;

const getAdminByUuid = async (uuid: string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ brand: IBackendBrand }>>(
      `/admin/brands/${uuid}`
    )
  ).data;

const create = async (payload: ICreateBrandDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ brand: IBackendBrand }>>(
      "/admin/brands",
      payload
    )
  ).data;

const update = async (uuid: string, payload: IUpdateBrandDTO) =>
  (
    await apiClient.put<TApiSuccessResponse<{ brand: IBackendBrand }>>(
      `/admin/brands/${uuid}`,
      payload
    )
  ).data;

const destroy = async (uuid: string) =>
  (await apiClient.delete<TApiSuccessResponse>(`/admin/brands/${uuid}`)).data;

export default {
  getPublicList,
  getPublicByUuid,
  getAdminList,
  getAdminByUuid,
  create,
  update,
  destroy,
};
