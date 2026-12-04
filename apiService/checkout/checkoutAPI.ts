import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import type {
  ICheckoutPreview,
  ICheckoutRequestDTO,
  ICheckoutValidation,
} from "./checkoutTypes";

const preview = async (payload: ICheckoutRequestDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<ICheckoutPreview>>(
      "/checkout/preview",
      payload
    )
  ).data;

const validate = async (payload: ICheckoutRequestDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<ICheckoutValidation>>(
      "/checkout/validate",
      payload
    )
  ).data;

export default {
  preview,
  validate,
};

