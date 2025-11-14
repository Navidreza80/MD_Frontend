/* eslint-disable */

import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { redirect } from "next/navigation";
import { getServerCookie } from "../storage/server-cookie";

export const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: baseURL,
});

const onSuccess = <T>(response: AxiosResponse<T>): T => {
  return response.data;
};

export const onError = async (error: AxiosError): Promise<never> => {
  if (error.response) {
    const { status, data } = error.response;

    if (status === 401 || status === 403) {
      redirect("/signin");
    } else if (status >= 400 && status < 500) {
      console.warn("Client Error:", status, data);
    } else if (status >= 500) {
      console.error("Server Error:", status, data);
    }
  } else if (error.request) {
    console.error("No response received:", error.request);
  } else {
    console.error("Axios setup error:", error.message);
  }

  return Promise.reject(error);
};

axiosInstance.interceptors.response.use(onSuccess, onError);

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await getServerCookie("token");
    if (typeof token === "string") {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    return Promise.reject(error);
  }
);

type TypedAxiosInstance = {
  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T>;
  post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T>;
  put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T>;
  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T>;
} & AxiosInstance;

const http = axiosInstance as TypedAxiosInstance;

export default http;
