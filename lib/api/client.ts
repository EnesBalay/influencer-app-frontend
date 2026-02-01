import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { ApiError, ErrorResponse } from './errors/ApiError';
import { ApiResponse } from './types';

/**
 * HTTP istemcisi konfigürasyonu
 */
const createHttpClient = (): AxiosInstance => {
  const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api/v1';
  const timeout = Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000;

  const client = axios.create({
    baseURL,
    timeout,
    withCredentials: true, // Cookies otomatik gönderilir/alınır
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Response interceptor - hata yönetimi
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const apiError = ApiError.fromAxiosError(error);
      return Promise.reject(apiError);
    }
  );

  return client;
};

export const httpClient = createHttpClient();

/**
 * Generic GET isteği
 */
export const httpGet = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  try {
    const response = await httpClient.get<T>(url, config);
    return response.data;
  } catch (error) {
    throw ApiError.fromUnknownError(error);
  }
};

/**
 * Generic POST isteği
 */
export const httpPost = async <TRequest, TResponse>(
  url: string,
  data?: TRequest,
  config?: AxiosRequestConfig
): Promise<TResponse> => {
  try {
    const response = await httpClient.post<TResponse>(url, data, config);
    return response.data;
  } catch (error) {
    throw ApiError.fromUnknownError(error);
  }
};

/**
 * Generic PUT isteği
 */
export const httpPut = async <TRequest, TResponse>(
  url: string,
  data?: TRequest,
  config?: AxiosRequestConfig
): Promise<TResponse> => {
  try {
    const response = await httpClient.put<TResponse>(url, data, config);
    return response.data;
  } catch (error) {
    throw ApiError.fromUnknownError(error);
  }
};

/**
 * Generic PATCH isteği
 */
export const httpPatch = async <TRequest, TResponse>(
  url: string,
  data?: TRequest,
  config?: AxiosRequestConfig
): Promise<TResponse> => {
  try {
    const response = await httpClient.patch<TResponse>(url, data, config);
    return response.data;
  } catch (error) {
    throw ApiError.fromUnknownError(error);
  }
};

/**
 * Generic DELETE isteği
 */
export const httpDelete = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  try {
    const response = await httpClient.delete<T>(url, config);
    return response.data;
  } catch (error) {
    throw ApiError.fromUnknownError(error);
  }
};
