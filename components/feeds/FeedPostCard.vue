<script setup lang="ts">
import { computed } from 'vue'
import type { PulseStory } from '~/types'
import { useContactsStore } from '~/stores/contacts'

const props = defineProps<{
  pulse: PulseStory
}>()

const contacts = useContactsStore()

const defaultUser = {
  displayName: 'Jane Doe',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
}

const user = computed(() => contacts.getUser(props.pulse.ownerId) ?? defaultUser)
</script>

<template>
  <div class="bg-ping-surface border border-white/5 rounded-2xl p-3 lg:p-4 shadow-sm">
    <div class="flex items-center gap-2.5">
      <Avatar :name="user.displayName" :avatar-url="user.avatarUrl" size="xs" shape="sm" />
      <div>
        <div class="font-bold text-xs text-slate-200">{{ user.displayName }}</div>
        <div class="text-[9px] text-slate-500 font-semibold uppercase tracking-wider">{{ pulse.type }} PULSE</div>
      </div>
    </div>
    <p class="text-xs text-slate-300 leading-relaxed font-medium mt-2">{{ pulse.content }}</p>
  </div>
</template>
