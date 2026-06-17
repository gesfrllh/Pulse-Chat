<script setup lang="ts">
import { useProfileStore } from '~/stores/profile'
import { useModals } from '~/composables/useModals'

const profile = useProfileStore()
const { open } = useModals()

function onStatusChange(e: Event) {
  const value = (e.target as HTMLSelectElement).value as 'Available' | 'Busy'
  profile.updateStatus(value)
}
</script>

<template>
  <header class="lg:hidden bg-ping-surface px-4 py-2.5 border-b border-white/5 flex items-center gap-3 z-40">
    <div class="relative w-10 h-10 cursor-pointer" @click="open('qr')">
      <img
        class="w-full h-full rounded-xl object-cover border border-ping-blue"
        :src="profile.avatar"
        alt="Avatar"
      >
      <span
        class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-ping-surface"
        :class="profile.isOnline ? 'bg-emerald-500' : 'bg-rose-500'"
      />
    </div>
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2">
        <span class="font-bold text-xs text-slate-100">{{ profile.displayName }}</span>
        <span
          class="bg-sky-500/10 text-sky-400 text-[8px] font-bold px-1 rounded border border-sky-500/20 cursor-pointer"
          @click="open('qr')"
        >
          PIN: {{ profile.pin }}
        </span>
      </div>
      <select
        class="bg-transparent border-none text-[10px] text-slate-400 font-medium italic outline-none cursor-pointer w-full p-0 focus:ring-0"
        :value="profile.status"
        @change="onStatusChange"
      >
        <option class="bg-ping-surface text-slate-300" value="Available">Available (Mood: Live design sync)</option>
        <option class="bg-ping-surface text-slate-300" value="Busy">Busy (No notifications)</option>
      </select>
    </div>
    <button
      class="text-slate-400 hover:text-slate-200 bg-white/5 hover:bg-white/10 p-1.5 rounded-lg transition-all"
      @click="open('qr')"
    >
      <i class="ph ph-qr-code text-sm" />
    </button>
  </header>
</template>
