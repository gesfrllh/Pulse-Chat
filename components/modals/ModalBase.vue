<script setup lang="ts">
const props = defineProps<{
  show: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 bg-black/75 backdrop-blur-sm z-[200] flex justify-center items-center p-4"
      @click.self="emit('close')"
    >
      <slot />
    </div>
  </Teleport>
</template>
