<script setup lang="ts">
import { ref } from 'vue'
import { useModals } from '~/composables/useModals'
import { useChatStore } from '~/stores/chat'
import ModalBase from './ModalBase.vue'

const { state, close } = useModals()
const chat = useChatStore()

const name = ref('')
const description = ref('')

const emit = defineEmits<{
  (e: 'created', roomId: string): void
}>()

function submit() {
  if (!name.value.trim()) return
  const roomId = chat.createRoom(name.value, description.value)
  name.value = ''
  description.value = ''
  close('createRoom')
  emit('created', roomId)
}
</script>

<template>
  <ModalBase :show="state.createRoom" @close="close('createRoom')">
    <div class="bg-ping-surface border border-white/10 rounded-2xl w-80 p-4 shadow-xl">
      <h4 class="font-bold text-sm text-slate-100 mb-3 flex items-center gap-1.5">
        <i class="ph ph-users-three text-ping-blue" /> Create New Group
      </h4>
      <input
        v-model="name"
        type="text"
        class="w-full bg-ping-surfaceLight border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none mb-2.5 focus:ring-1 focus:ring-ping-blue"
        placeholder="Group Name"
      >
      <input
        v-model="description"
        type="text"
        class="w-full bg-ping-surfaceLight border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none mb-4 focus:ring-1 focus:ring-ping-blue"
        placeholder="Description (Optional)"
      >
      <div class="flex justify-end gap-2 text-xs font-bold">
        <button class="px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 transition-all" @click="close('createRoom')">Cancel</button>
        <button class="px-3 py-2 bg-ping-blue hover:bg-sky-600 rounded-lg text-white transition-all" @click="submit">Create Group</button>
      </div>
    </div>
  </ModalBase>
</template>
