<template>
  <ClientOnly>
    <Icon v-bind="$attrs" />
    <template #fallback>
      <span class="inline-block" :style="{ width: '1em', height: '1em' }" />
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
</script>
