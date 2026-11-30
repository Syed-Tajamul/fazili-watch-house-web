export type TApiEnvelope<T = Record<string, never>> = {
  success: boolean;
  data: T;
  message: string;
};

export type TApiSuccessResponse<T = Record<string, never>> = TApiEnvelope<T>;

export type TApiErrorResponse = {
  apiStatus: number;
  statusText: string;
  status: string;
  message: string;
};
