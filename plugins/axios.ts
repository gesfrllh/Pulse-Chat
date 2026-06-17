import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const api: AxiosInstance = axios.create({
    baseURL: config.public.apiBase as string,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    }
  })

  api.interceptors.request.use(
    (request: InternalAxiosRequestConfig) => {
      const token = useCookie('access-token')
      const refresh = useCookie('refresh-token')

      if (token.value) {
        request.headers.Authorization = `Bearer ${token.value}`
      }

      if (refresh.value) {
        request.headers['X-Refresh-Token'] = refresh.value
      }

      return request
    },

    (error: AxiosError) => Promise.reject(error)
  )

  api.interceptors.response.use(
    (response) => response,

    async (error) => {
      const originalRequest = error.config

      if (
        error.response?.status === 401 &&
        !originalRequest._retry
      ) {
        originalRequest._retry = true

        try {
          const refreshToken = useCookie('refresh-token')

          const { data } = await axios.post(
            `${config.public.apiBase}/auth/refresh`,
            {
              refreshToken: refreshToken.value,
            }
          )

          const accessToken = useCookie('access-token')

          accessToken.value = data.accessToken

          originalRequest.headers.Authorization =
            `Bearer ${data.accessToken}`

          return api(originalRequest)
        } catch {
          useCookie('access-token').value = null
          useCookie('refresh-token').value = null

          await navigateTo('/')
        }
      }

      return Promise.reject(error)
    }
  )
  return {
    provide: {
      api,
    }
  }
})