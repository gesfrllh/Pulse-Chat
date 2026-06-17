<script setup lang="ts">
import { useChatStore } from '~/stores/chat'
import { useModals } from '~/composables/useModals'
import ChatListItem from './ChatListItem.vue'

const chat = useChatStore()
const { open } = useModals()

const emit = defineEmits<{
  (e: 'select', roomId: string): void
}>()

function select(roomId: string) {
  chat.openConversation(roomId)
  emit('select', roomId)
}

onMounted(() => {
  chat.getRooms()
})
</script>

<template>
  <div class="flex flex-col h-full w-full overflow-hidden">
    <div class="p-4 border-b border-white/5 flex justify-between items-center bg-black/10 flex-shrink-0">
      <h2 class="font-bold text-xs text-slate-200">Conversations</h2>
      <button class="text-ping-blue text-xs font-bold hover:text-sky-400 flex items-center gap-0.5" @click="open('createRoom')">
        <i class="ph ph-plus" /> New
      </button>
    </div>
    <div class="flex-grow overflow-y-auto">
      <ChatListItem
        v-for="room in chat.rooms"
        :key="room.id"
        :room="room"
        :active="room.id === chat.activeRoomId"
        @select="select"
      />
    </div>
  </div>
</template>
