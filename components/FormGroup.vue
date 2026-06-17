<template>
  <div class="space-y-2">
    <label 
      v-if="label"
      :for="id"
      class="block text-sm font-medium text-gray-700"
    >
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  required?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  id: () => `group-${Math.random().toString(36).substr(2, 9)}`
})
</script>