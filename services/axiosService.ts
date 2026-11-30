import axios from "axios";

import config from "@/config";
import type { TApiErrorResponse } from "@/apiService/types";

export const apiClient = axios.create({
  baseURL: config.apiBase,
  headers: {
    "Content-Type": "application/json",
  },
});

export function getStoredAuthToken(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(config.tokenStorageKey) || "";
  } catch {
    return "";
  }
}

export function setStoredAuthToken(token: string) {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(config.tokenStorageKey, token);
    } else {
      window.localStorage.removeItem(config.tokenStorageKey);
    }
  } catch {
    // ignore storage errors
  }
}

let initialized = false;

export const initializeAxios = () => {
  if (initialized) return;
  initialized = true;

  axios.defaults.baseURL = config.apiBase;

  const attachToken = (reqConfig: import("axios").InternalAxiosRequestConfig) => {
    const token = getStoredAuthToken();
    if (token && reqConfig.headers && !reqConfig.headers.Authorization) {
      reqConfig.headers.Authorization = `Bearer ${token}`;
    }
    return reqConfig;
  };

  const normalizeError = (error: unknown) => {
    const err = error as {
      response?: {
        status?: number;
        statusText?: string;
        data?: Record<string, unknown>;
      };
      message?: string;
    };
    if (err?.response?.data) {
      const normalized: TApiErrorResponse = {
        apiStatus: err.response.status ?? 500,
        statusText: err.response.statusText ?? "Error",
        status: String(err.response.data.status ?? "error"),
        message: String(err.response.data.message ?? err.message ?? "Request failed"),
      };
      return Promise.reject(normalized);
    }
    return Promise.reject(error);
  };

  apiClient.interceptors.request.use(attachToken);
  apiClient.interceptors.response.use((r) => r, normalizeError);
  axios.interceptors.request.use(attachToken);
  axios.interceptors.response.use((r) => r, normalizeError);
};
