<script setup lang="ts">
import { ref, watch, nextTick, computed } from 'vue'
import { useChatStore } from '~/stores/chat'
import { useModals } from '~/composables/useModals'
import { usePulseChime } from '~/composables/usePulseChime'
import { useShake } from '~/composables/useShake'
import MessageBubble from './MessageBubble.vue'
import PollCard from './PollCard.vue'
import type { SendMessagePayload } from '~/types/types_claude'

const props = defineProps<{
  showBack?: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const chat = useChatStore()
const { open } = useModals()
const { playPulseChime } = usePulseChime()

const messagesArea = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const { shake } = useShake(panel)

const inputText = ref('')
const imagePreview = ref<string | null>(null)
const expandedPreview = ref<string | null>(null)

const roomSubtitle = computed(() => {
  const room = chat.activeRoom
  if (!room) return ''
  return `${room.type}`
})

function scrollToBottom() {
  nextTick(() => {
    if (messagesArea.value) {
      messagesArea.value.scrollTop = messagesArea.value.scrollHeight
    }
  })
}

watch(() => chat.activeMessages.length, scrollToBottom)
watch(() => chat.activeRoomId, scrollToBottom, { immediate: true })

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') sendMessage()
}

function sendMessage() {
  if (!inputText.value.trim()) return
  const payload: SendMessagePayload = {
    content: inputText.value,
    type: 'TEXT',
    parentMsgId: ''
  }
  chat.sendTextMessage(payload)
  inputText.value = ''
}

function handlePulseAlert() {
  chat.sendPulseAlert(() => {
    playPulseChime()
    shake()
  })
}

function handleImageSelect(e: Event) {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (ev) => {
    imagePreview.value = ev.target?.result as string
  }
  reader.readAsDataURL(file)
  target.value = ''
}

function sendImage() {
  if (!imagePreview.value) return
  chat.sendImageMessage(imagePreview.value)
  imagePreview.value = null
}

function cancelImage() {
  imagePreview.value = null
}

function cancelReply() {
  chat.setReplyTo(null)
}
</script>

<template>
  <div ref="panel" class="flex flex-col h-full w-full overflow-hidden">
    <header class="bg-ping-surface px-3 py-2 lg:px-5 lg:py-3.5 border-b border-white/5 flex justify-between items-center flex-shrink-0 gap-3">
      <button
        v-if="showBack"
        class="text-ping-blue font-bold text-base px-1 hover:text-sky-400 transition-all lg:hidden"
        @click="emit('close')"
      >
        <VueIcon icon="ph-arrow-left" />
      </button>

      <div class="flex-grow min-w-0">
        <h3 class="font-bold text-xs lg:text-sm text-slate-100 truncate">{{ chat.activeRoom?.name }}</h3>
        <span class="text-[9px] lg:text-[10px] text-slate-400">
          {{ chat.isTyping ? 'typing...' : roomSubtitle }}
        </span>
      </div>

      <button
        class="text-[10px] lg:text-xs font-semibold bg-ping-surfaceLight hover:bg-slate-700 px-2 py-1 lg:px-3 lg:py-1.5 rounded-lg lg:rounded-xl border border-white/5 transition-all flex items-center gap-0.5 lg:gap-1"
        @click="open('poll')"
      >
        <VueIcon icon="ph-chart-bar-horizontal" />
        <span class="hidden lg:inline">Create Group Poll</span>
        <span class="lg:hidden">Poll</span>
      </button>
    </header>

    <div ref="messagesArea" class="flex-1 overflow-y-auto p-3.5 lg:p-5 space-y-3 lg:space-y-4 flex flex-col">
      <MessageBubble v-for="msg in chat.activeMessages" :key="msg.id" :message="msg" />
      <PollCard v-if="chat.activePoll && chat.activeRoomId" :poll="chat.activePoll" :room-id="chat.activeRoomId" />

      <!-- Typing indicator -->
      <div v-if="chat.isTyping && chat.activeMessages.length > 0" class="self-start flex items-center gap-2 px-3 py-2 rounded-xl bg-ping-surface border border-white/5">
        <div class="flex gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style="animation-delay: 0ms" />
          <span class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style="animation-delay: 150ms" />
          <span class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style="animation-delay: 300ms" />
        </div>
        <span class="text-[10px] text-slate-500 font-medium">typing...</span>
      </div>
    </div>

    <!-- Reply preview -->
    <div
      v-if="chat.replyToMessage"
      class="bg-ping-surfaceLight border-t border-white/5 px-3 lg:px-5 py-2 flex items-center gap-3 flex-shrink-0"
    >
      <div class="w-0.5 h-full bg-ping-blue rounded-full flex-shrink-0" />
      <div class="flex-1 min-w-0">
        <span class="text-[10px] font-bold text-ping-blue block">Replying to {{ chat.replyToMessage.senderName }}</span>
        <span class="text-[10px] text-slate-400 block truncate">{{ chat.replyToMessage.text }}</span>
      </div>
      <button class="text-slate-500 hover:text-slate-300 transition-all p-0.5" @click="cancelReply">
        <VueIcon icon="ph-x" class="text-sm" />
      </button>
    </div>

    <!-- Image preview -->
    <div
      v-if="imagePreview"
      class="bg-ping-surfaceLight border-t border-white/5 px-3 lg:px-5 py-2 flex items-center gap-3 flex-shrink-0"
    >
      <div
        class="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 cursor-pointer group"
        @click="expandedPreview = imagePreview"
      >
        <img :src="imagePreview" class="w-full h-full object-cover" alt="Preview" />
        <div class="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
          <VueIcon icon="ph-eye" class="text-white text-base" />
        </div>
      </div>
      <div class="flex-1 min-w-0">
        <span class="text-[10px] text-slate-400 block">Image ready to send</span>
        <span class="text-[9px] text-slate-500 block truncate">{{ imagePreview.length > 100000 ? 'Large' : 'Small' }} file</span>
      </div>
      <button
        class="text-[10px] font-bold px-4 py-1.5 rounded-lg bg-ping-blue text-white hover:bg-sky-600 transition-all"
        @click="sendImage"
      >
        Send
      </button>
      <button
        class="text-slate-500 hover:text-slate-300 transition-all p-0.5"
        @click="cancelImage"
      >
        <VueIcon icon="ph-x" class="text-sm" />
      </button>
    </div>

    <!-- Fullscreen image preview overlay -->
    <Teleport to="body">
      <div
        v-if="expandedPreview"
        class="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-6"
        @click="expandedPreview = null"
      >
        <div class="relative max-w-full max-h-full" @click.stop>
          <img :src="expandedPreview" class="max-w-full max-h-[90vh] rounded-2xl object-contain" alt="Preview" />
          <div class="absolute top-3 right-3 flex gap-2">
            <button
              class="bg-ping-blue hover:bg-sky-600 text-white w-9 h-9 rounded-xl flex items-center justify-center transition-all shadow-lg"
              title="Send image"
              @click="sendImage(); expandedPreview = null"
            >
              <VueIcon icon="ph-paper-plane-right" class="text-base" />
            </button>
            <button
              class="bg-white/10 hover:bg-white/20 text-white w-9 h-9 rounded-xl flex items-center justify-center transition-all shadow-lg"
              title="Close"
              @click="expandedPreview = null"
            >
              <VueIcon icon="ph-x" class="text-base" />
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <div class="bg-ping-surface border-t border-white/5 p-2 lg:p-3.5 flex items-center gap-2 lg:gap-3 flex-shrink-0">
      <button
        class="bg-ping-red hover:bg-rose-600 text-white font-extrabold text-[9px] lg:text-[10px] tracking-wider uppercase w-11 h-[34px] lg:w-auto lg:h-10 lg:px-4 rounded-lg lg:rounded-xl flex flex-col lg:flex-row items-center justify-center gap-0.5 lg:gap-1 transition-all shadow-md"
        @click="handlePulseAlert"
      >
        <VueIcon icon="ph-broadcast" class="text-xs lg:text-base" /><span>Pulse</span>
      </button>

      <!-- Image attachment -->
      <button
        class="text-slate-400 hover:text-sky-400 transition-all w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center"
        title="Send image"
        @click="fileInput?.click()"
      >
        <VueIcon icon="ph-image" class="text-sm lg:text-base" />
      </button>
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleImageSelect"
      />

      <input
        v-model="inputText"
        type="text"
        class="flex-grow bg-white/5 border border-white/5 rounded-lg lg:rounded-xl px-2.5 lg:px-4 py-1.5 lg:py-2.5 text-xs text-slate-100 outline-none focus:border-ping-blue transition-all"
        placeholder="Type a message..."
        @keydown="handleKeydown"
      >
      <button
        class="bg-ping-blue hover:bg-sky-600 text-white w-8 h-8 lg:w-10 lg:h-10 rounded-lg lg:rounded-xl flex items-center justify-center transition-all"
        @click="sendMessage"
      >
        <VueIcon icon="ph-paper-plane-right" class="text-xs lg:text-base" />
      </button>
    </div>
  </div>
</template>
