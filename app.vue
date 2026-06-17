<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ClientOnly>
    <Notification />
  </ClientOnly>
</template>

<script setup lang="ts">
const { init } = useAuth()
init()
</script>