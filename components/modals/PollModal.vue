<script setup lang="ts">
import { ref } from 'vue'
import { useModals } from '~/composables/useModals'
import { useChatStore } from '~/stores/chat'
import ModalBase from './ModalBase.vue'

const { state, close } = useModals()
const chat = useChatStore()

const question = ref('')
const option1 = ref('')
const option2 = ref('')

function submit() {
  if (!chat.activeRoomId) return
  chat.createPoll(chat.activeRoomId, question.value, option1.value, option2.value)
  question.value = ''
  option1.value = ''
  option2.value = ''
  close('poll')
}
</script>

<template>
  <ModalBase :show="state.poll" @close="close('poll')">
    <div class="bg-ping-surface border border-white/10 rounded-2xl w-80 p-4 shadow-xl">
      <h4 class="font-bold text-sm text-slate-100 mb-3 flex items-center gap-1.5">
        <i class="ph ph-chart-bar text-ping-blue" /> Create Circle Poll
      </h4>
      <input
        v-model="question"
        type="text"
        class="w-full bg-ping-surfaceLight border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none mb-2.5 focus:ring-1 focus:ring-ping-blue"
        placeholder="Enter poll question"
      >
      <input
        v-model="option1"
        type="text"
        class="w-full bg-ping-surfaceLight border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none mb-2 focus:ring-1 focus:ring-ping-blue"
        placeholder="Option 1"
      >
      <input
        v-model="option2"
        type="text"
        class="w-full bg-ping-surfaceLight border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none mb-4 focus:ring-1 focus:ring-ping-blue"
        placeholder="Option 2"
      >
      <div class="flex justify-end gap-2 text-xs font-bold">
        <button class="px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 transition-all" @click="close('poll')">Cancel</button>
        <button class="px-3 py-2 bg-ping-blue hover:bg-sky-600 rounded-lg text-white transition-all" @click="submit">Create</button>
      </div>
    </div>
  </ModalBase>
</template>
