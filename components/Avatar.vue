<script setup lang="ts">
const sizeMap = {
  xs: 'w-8 h-8 text-[11px]',
  sm: 'w-9 h-9 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-11 h-11 text-base',
  xl: 'w-16 h-16 text-lg',
} as const

const shapeMap = {
  sm: 'rounded-lg',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  full: 'rounded-full',
} as const

const palette = [
  'bg-ping-blue',
  'bg-ping-red',
  'bg-ping-purple',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-cyan-400',
  'bg-violet-500',
  'bg-orange-500',
  'bg-teal-500',
  'bg-rose-500',
] as const

const props = withDefaults(defineProps<{
  name: string
  avatarUrl?: string | null
  size?: keyof typeof sizeMap
  shape?: keyof typeof shapeMap
}>(), {
  size: 'md',
  shape: 'md',
})

function hashColor(name: string): number {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash)
}

const colorClass = computed(() => {
  const idx = hashColor(props.name) % palette.length
  return palette[idx]
})

const initial = computed(() =>
  props.name.charAt(0).toUpperCase()
)

const hasAvatar = computed(() =>
  props.avatarUrl && props.avatarUrl.trim().length > 0
)
</script>

<template>
  <div
    v-if="hasAvatar"
    :class="[sizeMap[size], shapeMap[shape], 'overflow-hidden flex-shrink-0 border border-white/5']"
  >
    <img
      :src="avatarUrl"
      :alt="name"
      class="w-full h-full object-cover"
    >
  </div>
  <div
    v-else
    :class="[
      sizeMap[size],
      shapeMap[shape],
      colorClass,
      'flex items-center justify-center text-white font-bold flex-shrink-0 border border-white/5'
    ]"
  >
    {{ initial }}
  </div>
</template><｜end▁of▁thinking｜>

<｜｜DSML｜｜tool_calls>
<｜｜DSML｜｜invoke name="read">
<｜｜DSML｜｜parameter name="filePath" string="true">C:\Users\dwi.aria\arya\chat-messenger\components\contacts\ContactListItem.vue