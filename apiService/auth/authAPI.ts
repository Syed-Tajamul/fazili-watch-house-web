import { apiClient, setStoredAuthToken } from "@/services/axiosService";
import type { TApiSuccessResponse } from "@/apiService/types";
import type {
  IAuthUser,
  ILoginDTO,
  ILoginResponse,
  IRegisterDTO,
  IVerifyEmailDTO,
} from "./authTypes";

const register = async (payload: IRegisterDTO) =>
  (
    await apiClient.post<
      TApiSuccessResponse<{ user: IAuthUser; verificationToken?: string }>
    >("/auth/register", payload)
  ).data;

const verifyEmail = async (payload: IVerifyEmailDTO) =>
  (
    await apiClient.post<TApiSuccessResponse<{ user: IAuthUser }>>(
      "/auth/verify-email",
      payload
    )
  ).data;

const login = async (payload: ILoginDTO) => {
  const res = (
    await apiClient.post<TApiSuccessResponse<ILoginResponse>>(
      "/auth/login",
      payload
    )
  ).data;
  if (res.data?.token) {
    setStoredAuthToken(res.data.token);
  }
  return res;
};

const logout = async () => {
  const res = (
    await apiClient.post<TApiSuccessResponse>("/auth/logout")
  ).data;
  setStoredAuthToken("");
  return res;
};

const me = async () =>
  (await apiClient.get<TApiSuccessResponse<{ user: IAuthUser }>>("/auth/me"))
    .data;

const googleLogin = async (payload: { idToken?: string; accessToken?: string }) => {
  const res = (
    await apiClient.post<TApiSuccessResponse<ILoginResponse>>(
      "/auth/google",
      payload
    )
  ).data;
  if (res.data?.token) {
    setStoredAuthToken(res.data.token);
  }
  return res;
};

const socialGoogle = async () =>
  (
    await apiClient.post<TApiSuccessResponse<{ url: string }>>(
      "/auth/social-google"
    )
  ).data;

export default {
  register,
  verifyEmail,
  login,
  googleLogin,
  socialGoogle,
  logout,
  me,
};
