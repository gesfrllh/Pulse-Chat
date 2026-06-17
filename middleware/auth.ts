export default defineNuxtRouteMiddleware(() => {
  if (process.client) {

    const user = useCookie('auth-user')
    const pin = useCookie('pin')
    if (!user.value || !pin) return navigateTo('/')

  }
})
