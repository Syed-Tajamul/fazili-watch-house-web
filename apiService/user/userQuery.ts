"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ISearchSortFilter } from "@/apiService/utils";
import { getStoredAuthToken } from "@/services/axiosService";
import userAPI from "./userAPI";
import type {
  IAdminCreateUserDTO,
  IChangePasswordDTO,
  IUpdateProfileDTO,
} from "./userTypes";

export enum User_Query_Key {
  Profile = "user-profile",
  AdminUsers = "admin-users",
}

const useQueryGetProfile = () =>
  useQuery({
    queryKey: [User_Query_Key.Profile],
    queryFn: () => userAPI.getProfile(),
    enabled: typeof window !== "undefined" && Boolean(getStoredAuthToken()),
  });

const useMutationUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IUpdateProfileDTO) => userAPI.updateProfile(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [User_Query_Key.Profile] });
    },
  });
};

const useMutationChangePassword = () =>
  useMutation({
    mutationFn: (payload: IChangePasswordDTO) => userAPI.changePassword(payload),
  });

const useQueryGetAdminUsers = (params?: ISearchSortFilter) =>
  useQuery({
    queryKey: [User_Query_Key.AdminUsers, params],
    queryFn: () => userAPI.getAdminUsers(params),
  });

const useMutationCreateAdminUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: IAdminCreateUserDTO) =>
      userAPI.createAdminUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [User_Query_Key.AdminUsers],
      });
    },
  });
};

const useMutationUpdateAdminUserStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: string | number; isActive: boolean }) =>
      userAPI.updateAdminUserStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [User_Query_Key.AdminUsers],
      });
    },
  });
};

export default {
  useQueryGetProfile,
  useMutationUpdateProfile,
  useMutationChangePassword,
  useQueryGetAdminUsers,
  useMutationCreateAdminUser,
  useMutationUpdateAdminUserStatus,
};
