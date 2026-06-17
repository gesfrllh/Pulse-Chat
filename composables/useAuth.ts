export function useAuth() {
  const store = useAuthStore()

  return {
    user: computed(() => store.user),
    loading: computed(() => store.loading),
    error: computed(() => store.error),
    isAuthenticated: computed(() => store.isAuthenticated),
    currentUser: computed(() => store.currentUser),
    login: store.login,
    register: store.register,
    logout: store.logout,
    init: store.init,
  }
}
