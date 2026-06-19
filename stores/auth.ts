import { authApi } from '~/api/auth'
import type { ApiUser, LoginPayload, RegisterPayload } from '~/types/types_claude'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<ApiUser | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => user.value !== null)
  const currentUser = computed(() => user.value)
  async function login(payload: LoginPayload): Promise<boolean> {
    loading.value = true
    error.value = null

    try {
      const res = await authApi.login(payload)
      user.value = res.user

      const userCookie = useCookie<ApiUser | null>('auth-user', { maxAge: 60 * 60 * 24 * 7 })
      userCookie.value = user.value

      const pin = useCookie('pin', { maxAge: 60 * 60 * 24 * 7 })
      pin.value = res.user.profile.pin

      const tokenCookie = useCookie('access-token', { maxAge: 60 * 60 * 24 * 7 })
      tokenCookie.value = res.accessToken

      if (res.refreshToken) {
        const refreshCookie = useCookie('refresh-token', { maxAge: 60 * 60 * 24 * 30 })
        refreshCookie.value = res.refreshToken
      }

      loading.value = false
      return true
    } catch (e: any) {
      error.value = e?.message || 'Login failed'
      loading.value = false
      return false
    }
  }

  async function register(payload: RegisterPayload): Promise<boolean> {
    loading.value = true
    error.value = null

    try {
      const res = await authApi.register(payload)
      user.value = res.user

      const userCookie = useCookie<ApiUser | null>('auth-user', { maxAge: 60 * 60 * 24 * 7 })
      userCookie.value = user.value

      const tokenCookie = useCookie('access-token', { maxAge: 60 * 60 * 24 * 7 })
      tokenCookie.value = res.accessToken

      if (res.refreshToken) {
        const refreshCookie = useCookie('refresh-token', { maxAge: 60 * 60 * 24 * 30 })
        refreshCookie.value = res.refreshToken
      }

      loading.value = false
      return true
    } catch (e: any) {
      error.value = e?.message || 'Registration failed'
      loading.value = false
      return false
    }
  }

  function logout() {
    user.value = null
    const userCookie = useCookie('auth-user')
    userCookie.value = null
    const tokenCookie = useCookie('access-token')
    tokenCookie.value = null
    const refreshCookie = useCookie('refresh-token')
    refreshCookie.value = null
    const pin = useCookie('pin')
    pin.value = null
    navigateTo('/')
  }

  function init() {
    const cookie = useCookie<ApiUser | null>('auth-user')
    if (cookie.value) {
      user.value = cookie.value
    }
  }

  return { user, loading, error, isAuthenticated, currentUser, login, register, logout, init }
})
