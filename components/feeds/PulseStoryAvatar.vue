<script setup lang="ts">
import { computed } from 'vue'
import type { PulseStory } from '~/types'
import { useContactsStore } from '~/stores/contacts'
import { useFeedsStore } from '~/stores/feeds'

const props = defineProps<{
  pulse: PulseStory
}>()

const contacts = useContactsStore()
const feeds = useFeedsStore()

const defaultUser = {
  displayName: 'Jane Doe',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
}

const user = computed(() => contacts.getUser(props.pulse.ownerId) ?? defaultUser)

const ringClass = computed(() =>
  props.pulse.type === 'PRIORITY'
    ? 'bg-gradient-to-tr from-ping-red to-ping-purple p-[2.5px] shadow-sm shadow-ping-redGlow animate-pulse'
    : 'bg-gradient-to-tr from-emerald-500 to-sky-500 p-[2.5px]',
)

const firstName = computed(() => user.value.displayName.split(' ')[0])
</script>

<template>
  <div class="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer" @click="feeds.openPulse(pulse)">
    <div class="w-12 h-12 rounded-full" :class="ringClass">
      <img
        v-if="user.avatarUrl"
        class="w-full h-full rounded-full object-cover border border-ping-base"
        :src="user.avatarUrl"
        :alt="user.displayName"
      >
      <div
        v-else
        class="w-full h-full rounded-full flex items-center justify-center bg-ping-blue border border-ping-base text-white text-sm font-bold"
      >
        {{ user.displayName.charAt(0).toUpperCase() }}
      </div>
    </div>
    <span class="text-[9px] text-slate-400 font-bold max-w-[48px] truncate text-center">{{ firstName }}</span>
  </div>
</template>
