"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import authAPI from "./authAPI";
import type { ILoginDTO, IRegisterDTO, IVerifyEmailDTO } from "./authTypes";
import { getStoredAuthToken } from "@/services/axiosService";

export enum Auth_Query_Key {
  Me = "auth-me",
}

const useQueryMe = () =>
  useQuery({
    queryKey: [Auth_Query_Key.Me],
    queryFn: () => authAPI.me(),
    enabled: typeof window !== "undefined" && Boolean(getStoredAuthToken()),
    retry: false,
  });

const useMutationRegister = () =>
  useMutation({
    mutationFn: (payload: IRegisterDTO) => authAPI.register(payload),
  });

const useMutationVerifyEmail = () =>
  useMutation({
    mutationFn: (payload: IVerifyEmailDTO) => authAPI.verifyEmail(payload),
  });

const useMutationLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ILoginDTO) => authAPI.login(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Auth_Query_Key.Me] });
    },
  });
};

const useMutationGoogleLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { idToken?: string; accessToken?: string }) =>
      authAPI.googleLogin(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [Auth_Query_Key.Me] });
    },
  });
};

const useMutationSocialGoogle = () =>
  useMutation({
    mutationFn: () => authAPI.socialGoogle(),
    onSuccess: (res) => {
      const url = res?.data?.url;
      if (url) {
        window.location.href = url;
      }
    },
  });

const useMutationLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => authAPI.logout(),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: [Auth_Query_Key.Me] });
    },
  });
};

export default {
  useQueryMe,
  useMutationRegister,
  useMutationVerifyEmail,
  useMutationLogin,
  useMutationGoogleLogin,
  useMutationSocialGoogle,
  useMutationLogout,
};
