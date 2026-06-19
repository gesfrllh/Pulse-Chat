<template>
  <div class="px-8 pt-9 pb-7 text-center relative">
    <div class="flex items-center justify-center gap-3 mb-4">
      <div class="signal-bars">
        <span class="animate-bar" style="height: 30%; animation-delay: 0s"></span>
        <span class="animate-bar" style="height: 60%; animation-delay: 0.15s"></span>
        <span class="animate-bar" style="height: 100%; animation-delay: 0.3s"></span>
        <span class="animate-bar" style="height: 75%; animation-delay: 0.45s"></span>
        <span class="animate-bar" style="height: 45%; animation-delay: 0.6s"></span>
      </div>
    </div>
    <h1 v-if="title !== ''" class="text-2xl font-extrabold tracking-tight text-white">{{ title }}</h1>
    <p v-if="subtitle !== ''" class="text-[12px] text-slate-400 font-medium mt-1.5">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; subtitle: string }>()
</script>

<style scoped>
.signal-bars {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 22px;
}
.signal-bars span {
  width: 4px;
  border-radius: 2px;
  background: linear-gradient(180deg, #38bdf8, #0284c7);
}
</style>