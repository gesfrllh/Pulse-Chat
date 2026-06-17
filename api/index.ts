import type { AxiosRequestConfig, Method } from 'axios'

export async function request<T = unknown>(
  url: string,
  method: Method = 'GET',
  payload?: unknown,
  config?: AxiosRequestConfig,
): Promise<T> {
  const { $api } = useNuxtApp()
  const res = await $api({ url, method, data: payload, ...config })
  return res.data.data
}

export const api = {
  get: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
    request<T>(url, 'GET', undefined, config),

  post: <T = unknown>(url: string, payload?: unknown, config?: AxiosRequestConfig) =>
    request<T>(url, 'POST', payload, config),

  put: <T = unknown>(url: string, payload?: unknown, config?: AxiosRequestConfig) =>
    request<T>(url, 'PUT', payload, config),

  patch: <T = unknown>(url: string, payload?: unknown, config?: AxiosRequestConfig) =>
    request<T>(url, 'PATCH', payload, config),

  delete: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
    request<T>(url, 'DELETE', undefined, config),
}
