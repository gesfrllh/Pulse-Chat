<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { useContactsStore } from '~/stores/contacts'
import { useFeedsStore } from '~/stores/feeds'

const feeds = useFeedsStore()
const contacts = useContactsStore()

const defaultUser = {
  displayName: 'Jane Doe',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
}

const user = computed(() => {
  const pulse = feeds.activePulse
  if (!pulse) return defaultUser
  return contacts.getUser(pulse.ownerId) ?? defaultUser
})

const tagClass = computed(() =>
  feeds.activePulse?.type === 'PRIORITY' ? 'bg-ping-red' : 'bg-emerald-500',
)

const fillWidth = ref('0%')
let timer: ReturnType<typeof setTimeout> | null = null

watch(
  () => feeds.activePulse,
  (pulse) => {
    if (timer) clearTimeout(timer)
    if (!pulse) {
      fillWidth.value = '0%'
      return
    }
    fillWidth.value = '0%'
    setTimeout(() => {
      fillWidth.value = '100%'
    }, 50)
    timer = setTimeout(() => {
      feeds.closePulse()
    }, 5000)
  },
)
</script>

<template>
  <div
    v-if="feeds.activePulse"
    class="fixed inset-0 bg-black z-[180] flex flex-col"
  >
    <div class="flex gap-1.5 p-3">
      <div class="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
        <div class="h-full bg-white transition-all duration-[5000ms] ease-linear" :style="{ width: fillWidth }" />
      </div>
    </div>
    <div class="flex justify-between items-center px-4 py-2">
      <div class="flex items-center gap-2.5">
        <Avatar :name="user.displayName" :avatar-url="user.avatarUrl" size="xs" shape="sm" />
        <span class="font-bold text-xs text-white">{{ user.displayName }}</span>
      </div>
      <span class="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full text-white" :class="tagClass">
        {{ feeds.activePulse.type }}
      </span>
      <button class="text-white hover:text-slate-300 text-xl font-bold" @click="feeds.closePulse()">&times;</button>
    </div>
    <div class="flex-grow flex items-center justify-center p-6 text-center">
      <p class="text-lg font-bold leading-relaxed text-white">{{ feeds.activePulse.content }}</p>
    </div>
    <div class="px-4 py-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between">
      <span class="text-[10px] text-slate-400 flex items-center gap-1">
        <i class="ph ph-eye" /> {{ feeds.activePulse.views }} views
      </span>
    </div>
  </div>
</template>
