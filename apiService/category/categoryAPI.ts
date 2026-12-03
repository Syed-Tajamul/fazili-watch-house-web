import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import { apiQueryGenerator, type ISearchSortFilter } from "@/apiService/utils";
import type {
  IBackendCategory,
  ICreateCategoryDTO,
  IUpdateCategoryDTO,
} from "./categoryTypes";

const getPublicList = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<TApiSuccessResponse<{ categories: IBackendCategory[] }>>(
      `/categories${apiQueryGenerator(params)}`
    )
  ).data;

const getPublicBySlug = async (slug: string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ category: IBackendCategory }>>(
      `/categories/${slug}`
    )
  ).data;

const getAdminList = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<
      TApiSuccessResponse<{ categories: IBackendCategory[]; total?: number }>
    >(`/admin/categories${apiQueryGenerator(params)}`)
  ).data;

const getAdminByUuid = async (uuid: string) =>
  (
    await apiClient.get<TApiSuccessResponse<{ category: IBackendCategory }>>(
      `/admin/categories/${uuid}`
    )
  ).data;

const create = async (payload: ICreateCategoryDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ category: IBackendCategory }>>(
      "/admin/categories",
      payload
    )
  ).data;

const update = async (uuid: string, payload: IUpdateCategoryDTO) =>
  (
    await apiClient.put<TApiSuccessResponse<{ category: IBackendCategory }>>(
      `/admin/categories/${uuid}`,
      payload
    )
  ).data;

const destroy = async (uuid: string) =>
  (await apiClient.delete<TApiSuccessResponse>(`/admin/categories/${uuid}`)).data;

export default {
  getPublicList,
  getPublicBySlug,
  getAdminList,
  getAdminByUuid,
  create,
  update,
  destroy,
};
