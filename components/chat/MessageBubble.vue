<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
import type { ChatMessage } from '~/types'
import { useContactsStore } from '~/stores/contacts'
import { useChatStore } from '~/stores/chat'
import { useAuthStore } from '~/stores/auth'

const props = defineProps<{
  message: ChatMessage
}>()

const contacts = useContactsStore()
const chat = useChatStore()
const auth = useAuthStore()

const editing = ref(false)
const editBuffer = ref('')
const editInput = ref<HTMLInputElement>()

const isSent = computed(() => props.message.senderId === auth.user?.id)

const senderName = computed(() => {
  if (isSent.value) return 'You'
  return contacts.getUser(props.message.senderId)?.displayName ?? 'Alice Watson'
})

const isPulseAlert = computed(() => props.message.text.includes('🚨 [Pulse Alert]'))

const bubbleClass = computed(() => {
  if (isPulseAlert.value) {
    return 'bg-ping-red/20 border border-ping-red text-ping-red font-bold rounded-xl shadow-lg shadow-ping-redGlow'
  }
  return isSent.value
    ? 'bg-ping-blue text-white rounded-tr-[2px] rounded-l-2xl'
    : 'bg-ping-surface border border-white/5 text-slate-100 rounded-tl-[2px] rounded-r-2xl'
})

function startEdit() {
  editBuffer.value = props.message.text
  editing.value = true
  nextTick(() => editInput.value?.focus())
}

function saveEdit() {
  if (editBuffer.value.trim() && editBuffer.value !== props.message.text) {
    chat.editMessage(props.message.id, editBuffer.value.trim())
  }
  editing.value = false
}

function cancelEdit() {
  editing.value = false
}

function handleDelete() {
  if (confirm('Delete this message?')) {
    chat.deleteMessage(props.message.id)
  }
}

function handleReply() {
  chat.setReplyTo({
    id: props.message.id,
    text: props.message.text,
    senderId: props.message.senderId,
    senderName: senderName.value,
  })
}

function onEditKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') saveEdit()
  if (e.key === 'Escape') cancelEdit()
}
</script>

<template>
  <div
    class="flex flex-col max-w-[80%] group"
    :class="isSent ? 'self-end items-end' : 'self-start items-start'"
  >
    <span class="text-[9px] text-slate-500 font-bold mb-0.5 px-1">{{ senderName }}</span>

    <!-- Reply quote -->
    <div
      v-if="message.replyTo"
      class="flex items-center gap-2 mb-0.5 px-2 py-1 rounded-lg max-w-full opacity-70"
      :class="isSent ? 'bg-ping-blue/30' : 'bg-white/5'"
    >
      <div class="w-0.5 h-full rounded-full flex-shrink-0" :class="isSent ? 'bg-ping-blue' : 'bg-slate-500'" />
      <div class="min-w-0 flex-1">
        <span class="text-[9px] font-bold block truncate" :class="isSent ? 'text-white/70' : 'text-slate-300'">
          {{ message.replyTo.senderName }}
        </span>
        <span class="text-[9px] block truncate" :class="isSent ? 'text-white/50' : 'text-slate-400'">
          {{ message.replyTo.text }}
        </span>
      </div>
    </div>

    <!-- Bubble -->
    <div v-if="!editing" class="p-3 text-xs leading-relaxed relative" :class="bubbleClass">
      <!-- Image -->
      <img
        v-if="message.image"
        :src="message.image"
        class="max-w-full rounded-lg mb-2 object-cover max-h-60"
        alt="Shared image"
      />
      <div>{{ message.text }}</div>
      <div class="flex items-center gap-1.5 mt-1.5 text-[9px] text-slate-400">
        <span>{{ message.time }}</span>
        <span v-if="isSent" class="inline-flex items-center">
          <VueIcon
            v-if="message.receipt === 'sent'"
            icon="ph-check"
            class="text-slate-400 text-[10px]"
          />
          <VueIcon
            v-else-if="message.receipt === 'delivered'"
            icon="ph-checks"
            class="text-slate-400 text-[10px]"
          />
          <VueIcon
            v-else-if="message.receipt === 'read'"
            icon="ph-checks"
            class="text-ping-blue text-[11px]"
          />
        </span>
      </div>

      <!-- Hover actions -->
      <div
        v-if="isSent && !isPulseAlert"
        class="absolute -top-2 right-0 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <button
          class="bg-ping-surfaceLight border border-white/10 text-slate-300 hover:text-sky-400 w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all"
          title="Edit"
          @click="startEdit"
        >
          <VueIcon icon="ph-pencil-simple-line" />
        </button>
        <button
          class="bg-ping-surfaceLight border border-white/10 text-slate-300 hover:text-rose-400 w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all"
          title="Delete"
          @click="handleDelete"
        >
          <VueIcon icon="ph-trash" />
        </button>
      </div>
      <button
        v-if="!isPulseAlert"
        class="absolute -bottom-2 text-slate-500 hover:text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity text-[9px] bg-ping-surface border border-white/5 px-1.5 py-0.5 rounded-md"
        :class="isSent ? 'left-0' : 'right-0'"
        title="Reply"
        @click="handleReply"
      >
        <VueIcon icon="ph-arrow-bend-up-left" />
      </button>
    </div>

    <!-- Edit mode -->
    <div v-else class="flex items-center gap-1.5 w-full">
      <input
        ref="editInput"
        v-model="editBuffer"
        class="flex-1 bg-ping-surfaceLight border border-ping-blue rounded-lg px-2.5 py-1.5 text-xs text-slate-100 outline-none"
        @keydown="onEditKeydown"
      />
      <button class="text-emerald-400 hover:text-emerald-300 text-xs p-1" @click="saveEdit">
        <VueIcon icon="ph-check" />
      </button>
      <button class="text-rose-400 hover:text-rose-300 text-xs p-1" @click="cancelEdit">
        <VueIcon icon="ph-x" />
      </button>
    </div>

    <div v-if="message.reactions?.length" class="flex gap-1 mt-1">
      <span
        v-for="(r, idx) in message.reactions"
        :key="idx"
        class="bg-white/5 border border-white/5 px-1.5 py-0.5 rounded-lg text-[9px]"
      >
        {{ r.emoji }} {{ r.count }}
      </span>
    </div>
  </div>
</template>
