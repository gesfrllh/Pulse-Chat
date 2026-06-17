<script setup lang="ts">
import { computed } from 'vue'
import { useModals } from '~/composables/useModals'
import { useProfileStore } from '~/stores/profile'
import ModalBase from './ModalBase.vue'

const { state, close } = useModals()
const profile = useProfileStore()

const qrUrl = computed(() => `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=PING-${profile.pin}`)
</script>

<template>
  <ModalBase :show="state.qr" @close="close('qr')">
    <div class="bg-ping-surface border border-white/10 rounded-2xl w-80 p-5 flex flex-col items-center text-center shadow-xl">
      <h4 class="font-bold text-sm text-slate-100 mb-4 flex items-center gap-1.5">
        <i class="ph ph-qr-code text-ping-blue" /> Barcode Profile
      </h4>
      <div class="w-36 h-36 bg-white p-2 rounded-xl flex items-center justify-center mb-4">
        <img :src="qrUrl" alt="QR Code" class="w-full h-full object-contain">
      </div>
      <div class="font-bold text-sm text-slate-200">PIN: {{ profile.pin }}</div>
      <p class="text-[10px] text-slate-400 mt-1.5 mb-5">Have other users scan this barcode or search this PIN to connect directly.</p>
      <button class="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-300 font-bold text-xs transition-all" @click="close('qr')">Close</button>
    </div>
  </ModalBase>
</template>
