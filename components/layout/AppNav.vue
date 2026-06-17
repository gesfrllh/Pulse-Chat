<script setup lang="ts">
import { useProfileStore } from '~/stores/profile'
import { useModals } from '~/composables/useModals'

export type TabName = 'Chats' | 'Contacts' | 'Feeds' | 'Invitations' | 'Profile'

const props = defineProps<{
  active: TabName
}>()

const emit = defineEmits<{
  (e: 'change', tab: TabName): void
}>()

const profile = useProfileStore()
const { open } = useModals()

const tabs: { id: TabName; icon: string; label: string }[] = [
  { id: 'Chats', icon: 'ph-chat-circle', label: 'Chats' },
  { id: 'Contacts', icon: 'ph-users', label: 'Contacts' },
  { id: 'Feeds', icon: 'ph-broadcast', label: 'Feeds' },
  { id: 'Invitations', icon: 'ph-envelope-simple', label: 'Invite' },
]

function onStatusChange(e: Event) {
  const value = (e.target as HTMLSelectElement).value as 'Available' | 'Busy'
  profile.updateStatus(value)
}
</script>

<template>
  <nav
    class="
      order-2 lg:order-1
      h-14 lg:h-full
      w-full lg:w-16
      bg-ping-surface border-t lg:border-t-0 lg:border-r border-white/5
      grid grid-cols-4 lg:grid-cols-1
      lg:flex lg:flex-col lg:items-center lg:py-5 lg:gap-6
      select-none flex-shrink-0 z-50
    "
  >
    <div class="relative w-10 h-10 cursor-pointer hidden lg:block" @click="emit('change', 'Profile')">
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

    <!-- Tab buttons -->
    <div class="contents lg:flex lg:flex-col lg:gap-4 lg:flex-grow lg:w-full lg:items-center">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="flex flex-col justify-center items-center gap-0.5 lg:w-10 lg:h-10 lg:rounded-xl transition-all lg:hover:bg-white/5"
        :class="active === tab.id ? 'text-ping-blue' : 'text-slate-400 lg:hover:text-slate-200'"
        :title="tab.label"
        @click="emit('change', tab.id)"
      >
        <VueIcon :icon="tab.icon" />
        <span class="text-[9px] font-bold lg:hidden">{{ tab.label }}</span>
      </button>
    </div>

    <!-- Status & barcode (desktop only) -->
    <div class="hidden lg:flex lg:flex-col lg:gap-3.5 lg:items-center">
      <select
        class="bg-transparent border-none text-[9px] text-slate-400 outline-none w-14 text-center cursor-pointer font-bold italic p-0 focus:ring-0"
        :value="profile.status"
        @change="onStatusChange"
      >
        <option value="Available">Online</option>
        <option value="Busy">Busy</option>
      </select>
      <button
        class="text-slate-400 hover:text-slate-200 bg-white/5 hover:bg-white/10 p-2 rounded-xl transition-all"
        title="My Barcode"
        @click="open('qr')"
      >
        <i class="ph ph-qr-code text-sm" />
      </button>
    </div>
  </nav>
</template>
