import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { ApiResponse } from "@/types/index";

export type HTTPMethod = "get" | "post" | "put" | "delete" | "patch";

export interface FetcherOptions<TResponse = unknown, TData = unknown> {
  url: string;
  method?: HTTPMethod;
  data?: TData;
  config?: AxiosRequestConfig<TResponse>;
}

export async function fetcher<TResponse = unknown, TData = unknown>({
  url,
  method = "get",
  data,
  config = {},
}: FetcherOptions<TResponse, TData>): Promise<ApiResponse<TResponse>> {
  try {
    const response: AxiosResponse<ApiResponse<TResponse>> = await axios({
      url,
      method,
      data,
      ...config,
    });

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response?.status !== 401) console.error(error);

      const message =
        ((error.response?.data as ApiResponse)?.error as string) ||
        "An error occurred";
      throw new Error(message);
    }

    throw new Error((error as Error).message || "An error occurred");
  }
}
