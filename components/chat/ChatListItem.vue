<script setup lang="ts">
import type { ChatRoom } from '~/types'

const props = defineProps<{
  room: ChatRoom
  active: boolean
}>()

const emit = defineEmits<{
  (e: 'select', roomId: string): void
}>()

const borderIndicator = computed(() => {
  if (props.room.circleType === 'INNER_CIRCLE') return 'bg-ping-purple shadow-sm'
  if (props.room.circleType === 'CIRCLE') return 'bg-ping-blue shadow-sm'
  return 'bg-slate-500'
})
</script>

<template>
  <div
    class="flex items-center gap-3.5 px-4 py-3.5 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-all"
    :class="active ? 'bg-white/5 border-ping-blue/30' : 'border-transparent'"
    @click="emit('select', room.id)"
  >
    <div class="relative w-11 h-11 flex-shrink-0">
      <span class="absolute top-0 left-0 w-3 h-3 rounded-full border border-ping-base z-10" :class="borderIndicator" />
      <Avatar :name="room.name" size="lg" shape="md" />
    </div>
    <div class="flex-grow min-w-0">
      <div class="flex justify-between items-baseline mb-1">
        <span class="truncate pr-2" :class="room.unread > 0 ? 'font-extrabold text-xs text-slate-100' : 'font-bold text-xs text-slate-200'">{{ room.name }}</span>
        <span class="text-[9px] text-slate-500 font-medium">{{ room.time }}</span>
      </div>
      <div class="flex justify-between items-center gap-3">
        <span class="text-[11px] truncate flex-grow" :class="room.unread > 0 ? 'font-semibold text-slate-300' : 'text-slate-400'">{{ room.lastMessage }}</span>
        <span
          v-if="room.unread > 0"
          class="bg-ping-blue text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full"
        >
          {{ room.unread }}
        </span>
      </div>
    </div>
  </div>
</template>
