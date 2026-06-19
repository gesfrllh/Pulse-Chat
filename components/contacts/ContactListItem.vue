<script setup lang="ts">
import type { PingUser, ContactFilter, CircleType } from '~/types'
import { useContactsStore } from '~/stores/contacts'
import { useChatStore } from '~/stores/chat'

const props = defineProps<{
  user: PingUser
}>()

const contacts = useContactsStore()
const chat = useChatStore()

const emit = defineEmits<{
  (e: 'chat-started', roomId: string): void
}>()


// async function startChat() {
//   console.log(props.user)
//   const roomId = await chat.initializeChatWithContact(
//     props.user.id,
//     props.user.displayName
//   )
//   emit('chat-started', roomId)
// }

/**
 * PUT /api/v1/circles/members  (or POST /api/v1/connections/block/:id for BLOCK)
 */
function onCircleChange(e: Event) {
  const value = (e.target as HTMLSelectElement).value as ContactFilter | 'BLOCK'
  contacts.updateCircleCategory(props.user.id, value)
}
</script>

<template>
  <div class="flex items-center gap-3 px-4 py-3.5 border-b border-white/5">
    <!-- <Avatar :name="user.displayName" :avatar-url="user.avatarUrl" size="md" shape="md" /> -->
    <div class="flex-grow min-w-0">
      <div class="font-bold text-xs text-slate-200 truncate flex items-center gap-1.5">
        <span>{{ user }}</span>
        <span class="bg-sky-500/10 text-sky-400 text-[8px] font-bold px-1 rounded border border-sky-500/20">PIN: {{ user }}</span>
      </div>
      <div class="text-[10px] text-slate-400 truncate italic mt-0.5">{{ user }}</div>
    </div>
    <div class="flex items-center gap-2">
      <button
        class="p-1.5 bg-ping-blue/10 hover:bg-ping-blue/35 text-ping-blue hover:text-white rounded-lg transition-all"
        title="Start Chat"
        >
        <!-- @click="startChat" -->
        <VueIcon icon="ph:chat-circle" class=" text-sm" />
      </button>
      <!-- <select
        class="bg-ping-surfaceLight border border-white/5 rounded-lg px-1 py-0.5 text-[9px] text-slate-300 font-bold outline-none cursor-pointer focus:ring-1 focus:ring-ping-blue"
        :value="user.circleType"
        @change="onCircleChange"
      >
        <option value="CONNECTION">Connection</option>
        <option value="CIRCLE">Circle</option>
        <option value="INNER_CIRCLE">Inner Circle</option>
        <option value="BLOCK" class="text-rose-500">Block</option>
      </select> -->
    </div>
  </div>
</template>
