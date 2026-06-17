<script setup lang="ts">
import { onMounted } from 'vue'
import { useInvitesStore } from '~/stores/invites'
import { useModals } from '~/composables/useModals'
import InviteCard from './InviteCard.vue'

const invites = useInvitesStore()
const { open } = useModals()

onMounted(() => {
  invites.fetchRequests()
})
</script>

<template>
  <div class="flex flex-col h-full w-full overflow-hidden">
    <div class="p-2 lg:p-4 border-b border-white/5 flex justify-between items-center bg-black/10 flex-shrink-0">
      <h2 class="font-bold text-xs text-slate-200 hidden lg:block">Invitations</h2>
      <button
        class="text-[9px] lg:text-[10px] font-bold bg-ping-blue hover:bg-sky-600 text-white px-2.5 lg:px-2 py-1.5 lg:py-1 rounded-lg transition-all shadow-md flex items-center gap-1 ml-auto"
        @click="open('invite')"
      >
        <i class="ph ph-envelope-simple-open lg:ph-user-plus text-xs" /> Invite PIN
      </button>
    </div>

    <div class="flex-grow overflow-y-auto">
      <div v-if="invites.loading" class="text-center py-10 text-xs text-slate-500 font-bold">
        Loading...
      </div>
      <div v-else-if="invites.requests.length === 0" class="text-center py-10 text-xs text-slate-500 font-bold">
        No pending connection invites.
      </div>
      <InviteCard
        v-for="req in invites.requests"
        :key="req.id"
        :request="req"
      />
    </div>
  </div>
</template>
