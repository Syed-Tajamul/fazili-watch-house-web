import { apiClient } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import { apiQueryGenerator, type ISearchSortFilter } from "@/apiService/utils";
import type {
  IAdminCreateUserDTO,
  IChangePasswordDTO,
  IUpdateProfileDTO,
  IUserProfile,
} from "./userTypes";

const getProfile = async () =>
  (
    await apiClient.get<TApiSuccessResponse<{ user: IUserProfile }>>(
      "/users/me"
    )
  ).data;

const updateProfile = async (payload: IUpdateProfileDTO) =>
  (
    await apiClient.patch<TApiSuccessResponse<{ user: IUserProfile }>>(
      "/users/me",
      payload
    )
  ).data;

const changePassword = async (payload: IChangePasswordDTO) =>
  (
    await apiClient.patch<TApiSuccessResponse>(
      "/users/me/password",
      payload
    )
  ).data;

const deleteAccount = async () =>
  (await apiClient.delete<TApiSuccessResponse>("/users/me")).data;

const getAdminUsers = async (params?: ISearchSortFilter) =>
  (
    await apiClient.get<
      TApiSuccessResponse<{ users: IUserProfile[]; total?: number }>
    >(`/admin/users${apiQueryGenerator(params)}`)
  ).data;

const createAdminUser = async (payload: IAdminCreateUserDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ user: IUserProfile }>>(
      "/admin/users",
      payload
    )
  ).data;

const updateAdminUserStatus = async (id: string | number, isActive: boolean) =>
  (
    await apiClient.patch<TApiSuccessResponse<{ user: IUserProfile }>>(
      `/admin/users/${id}/status`,
      { isActive }
    )
  ).data;

export default {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
  getAdminUsers,
  createAdminUser,
  updateAdminUserStatus,
};
