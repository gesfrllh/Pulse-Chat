<template>
  <div
    v-if="modelValue"
    :class="[
      'p-4 rounded-lg border flex items-center gap-3 transition',
      typeStyles[type]
    ]"
    role="alert"
  >
    <div :class="'text-xl flex-shrink-0'">
      {{ icons[type] }}
    </div>
    <div class="flex-1">
      <p v-if="title" :class="['font-semibold', titleClass]">{{ title }}</p>
      <p :class="textClass">
        <slot>{{ message }}</slot>
      </p>
    </div>
    <button
      v-if="closable"
      @click="$emit('update:modelValue', false)"
      :class="['flex-shrink-0 text-lg hover:opacity-70 transition']"
    >
      ✕
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean
  type?: 'error' | 'success' | 'warning' | 'info'
  message?: string
  title?: string
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  closable: true
})

defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const typeStyles = {
  error: 'bg-red-50 border-red-200 text-red-800',
  success: 'bg-green-50 border-green-200 text-green-800',
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800'
}

const icons = {
  error: '❌',
  success: '✅',
  warning: '⚠️',
  info: 'ℹ️'
}

const titleClass = computed(() => {
  const typeClasses = {
    error: 'text-red-900',
    success: 'text-green-900',
    warning: 'text-yellow-900',
    info: 'text-blue-900'
  }
  return typeClasses[props.type]
})

const textClass = computed(() => {
  const typeClasses = {
    error: 'text-red-700',
    success: 'text-green-700',
    warning: 'text-yellow-700',
    info: 'text-blue-700'
  }
  return typeClasses[props.type]
})
</script>
