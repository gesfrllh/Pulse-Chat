<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'purple' | 'ghost'
  icon?: string
  iconPosition?: 'left' | 'right'
  loading?: boolean
  type?: 'button' | 'submit'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  icon: '',
  iconPosition: 'right',
  loading: false,
  type: 'button'
})

defineEmits<{ click: [] }>()

const variantClasses: Record<string, string> = {
  primary: 'bg-ping-blue hover:bg-sky-600 text-white shadow-lg shadow-ping-blueGlow',
  purple: 'bg-ping-purple hover:bg-purple-600 text-white shadow-lg shadow-ping-purpleGlow',
  secondary: 'bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200',
  ghost: 'bg-transparent hover:bg-white/5 text-slate-400 hover:text-slate-200'
}
</script>

<template>
  <button
    :type="type"
    :disabled="loading"
    @click="$emit('click')"
    :class="[
      'w-full flex items-center justify-center gap-2.5 font-bold text-xs py-3.5 rounded-2xl transition-all disabled:opacity-70',
      variantClasses[variant]
    ]"
  >
    <VueIcon v-if="loading" icon="ph:circle-notch" class="animate-spin text-sm" />
    <template v-else>
      <VueIcon v-if="icon && iconPosition === 'left'" :icon="icon.includes(':') ? icon : `ph:${icon.replace('ph-', '')}`" class="text-sm" />
    </template>
    <span><slot /></span>
    <VueIcon v-if="icon && iconPosition === 'right' && !loading" :icon="icon.includes(':') ? icon : `ph:${icon.replace('ph-', '')}`" class="text-sm" />
  </button>
</template>