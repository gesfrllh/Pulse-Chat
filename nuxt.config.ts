export default defineNuxtConfig({
  compatibilityDate: '2026-06-07',
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  typescript: { strict: true },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE_URL,
      pusherKey: process.env.NUXT_PUBLIC_PUSHER_APP_KEY,
      pusherCluster: process.env.NUXT_PUBLIC_PUSHER_CLUSTER,
    },
  },
  tailwindcss: {
    configPath: 'tailwind.config.ts',
  },
  devtools: { enabled: false },
})
