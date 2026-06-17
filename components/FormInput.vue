<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  modelValue: string
  label?: string
  type?: string
  placeholder?: string
  icon?: string
  link?: string
  linkText?: string
  autocomplete?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  type: 'text',
  placeholder: '',
  icon: '',
  link: '',
  linkText: '',
  autocomplete: 'off'
})

defineEmits<{ 'update:modelValue': [value: string] }>()

const visible = ref(false)
const isPassword = computed(() => props.type === 'password')
const resolvedType = computed(() => (isPassword.value && visible.value ? 'text' : props.type))
</script>

<template>
  <div>
    <div v-if="label || link" class="flex justify-between items-center mb-1.5">
      <label v-if="label" class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        {{ label }}
      </label>
      <NuxtLink
        v-if="link"
        :to="link"
        class="text-[10px] font-bold hover:underline px-2 text-ping-blue hover:text-sky-400 transition-all"
      >
        {{ linkText }}
      </NuxtLink>
    </div>

    <div class="relative">
      <VueIcon v-if="icon" :icon="icon.includes(':') ? icon : `ph:${icon.replace('ph-', '')}`" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-base pointer-events-none" />
      <input
        :type="resolvedType"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :class="[
          'input-glow w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 text-xs text-slate-100 outline-none focus:border-ping-blue transition-all placeholder:text-slate-500',
          icon ? 'pl-10' : 'pl-4',
          isPassword ? 'pr-11' : 'pr-4'
        ]"
      />
      <button
        v-if="isPassword"
        type="button"
        @click="visible = !visible"
        class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-all"
        tabindex="-1"
      >
        <VueIcon :icon="visible ? 'ph:eye-slash' : 'ph:eye'" class="text-base" />
      </button>
    </div>
    <slot name="below" />
  </div>
</template>