<script setup lang="ts">
import { ref } from 'vue'
import { useModals } from '~/composables/useModals'
import { useInvitesStore } from '~/stores/invites'
import ModalBase from './ModalBase.vue'

const { state, close } = useModals()
const invites = useInvitesStore()

const pin = ref('')
const sending = ref(false)

async function submit() {
  if (!pin.value.trim()) return
  sending.value = true
  try {
    await invites.sendRequest(pin.value)
    pin.value = ''
    close('invite')
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <ModalBase :show="state.invite" @close="close('invite')">
    <div class="bg-ping-surface border border-white/10 rounded-2xl w-80 p-4 shadow-xl">
      <h4 class="font-bold text-sm text-slate-100 mb-3 flex items-center gap-1.5">
        <i class="ph ph-user-plus text-ping-blue" /> Invite via PIN
      </h4>
      <input
        v-model="pin"
        type="text"
        class="w-full bg-ping-surfaceLight border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none mb-3 focus:ring-1 focus:ring-ping-blue focus:border-ping-blue"
        placeholder="Enter 8-digit PIN"
      >
      <div class="flex justify-end gap-2 text-xs font-bold">
        <button class="px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 transition-all" @click="close('invite')">Cancel</button>
        <button class="px-3 py-2 bg-ping-blue hover:bg-sky-600 rounded-lg text-white transition-all" @click="submit">Send Invite</button>
      </div>
    </div>
  </ModalBase>
</template>
