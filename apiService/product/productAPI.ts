import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import { apiQueryGenerator, type ISearchSortFilter } from "@/apiService/utils";
import type {
  IBackendProduct,
  ICreateProductDTO,
  IProductDTO,
  IProductImage,
  IUpdateProductDTO,
} from "./productTypes";

const getAll = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<TApiSuccessResponse<{ products: IBackendProduct[] }>>(
      `/products${apiQueryGenerator(params)}`
    )
  ).data;

const getProduct = async ({ uuid }: IProductDTO) =>
  (
    await apiClient.get<TApiSuccessResponse<{ product: IBackendProduct }>>(
      `/products/${uuid}`
    )
  ).data;

const getProductImages = async (productId: string | number) =>
  (
    await apiClient.get<TApiSuccessResponse<{ images: IProductImage[] }>>(
      `/products/${productId}/images`
    )
  ).data;

const add = async (product: ICreateProductDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ product: IBackendProduct }>>(
      "/products",
      product
    )
  ).data;

const update = async (uuid: string, product: IUpdateProductDTO) =>
  (
    await apiClient.put<TApiSuccessResponse<{ product: IBackendProduct }>>(
      `/products/${uuid}`,
      product
    )
  ).data;

const destroy = async ({ uuid }: IProductDTO) =>
  (await apiClient.delete<TApiSuccessResponse>(`/products/${uuid}`)).data;

export default {
  getAll,
  getProduct,
  getProductImages,
  add,
  update,
  destroy,
};
