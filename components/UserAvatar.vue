<template>
  <div
    :class="[
      'rounded-full flex items-center justify-center text-white font-semibold',
      sizeClasses[size],
      bgColorClass
    ]"
  >
    {{ initials }}
  </div>
</template>

<script setup lang="ts">
interface Props {
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  bgColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  bgColor: 'bg-primary-500'
})

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg'
}

const initials = computed(() => {
  return props.name.charAt(0).toUpperCase()
})

const bgColorClass = computed(() => {
  if (props.bgColor.startsWith('bg-')) return props.bgColor
  const colorMap: Record<string, string> = {
    pink: 'bg-pink-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500'
  }
  return colorMap[props.bgColor] || 'bg-primary-500'
})
</script>
