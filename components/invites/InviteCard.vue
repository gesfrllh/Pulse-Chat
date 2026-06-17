<script setup lang="ts">
import type {  User } from '~/types'
import { useInvitesStore } from '~/stores/invites'

const props = defineProps<{
  request: User
}>()

const invites = useInvitesStore()
</script>

<template>
  <div class="p-3 lg:p-4 border-b border-white/5">
    <div class="flex items-center gap-3">
      <Avatar :name="request.user?.displayName ?? '?'" :avatar-url="request.user?.avatarUrl" size="sm" shape="md" />
      <div>
        <div class="font-bold text-xs text-slate-200">{{ request.user?.displayName }}</div>
        <div class="text-[9px] text-ping-blue font-bold">PIN: {{ request.user?.pin }}</div>
      </div>
    </div>
    <div class="flex gap-2 mt-2 justify-end" v-if="request.type === 'incoming'">
      <button
        class="px-3 py-1.5 bg-ping-blue hover:bg-sky-600 rounded-lg text-white font-bold text-[10px] transition-all"
        @click="invites.acceptRequest(request.id)"
      >
        Accept
      </button>
      <button
        class="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 font-bold text-[10px] transition-all"
        @click="invites.rejectRequest(request.id)"
      >
        Reject
      </button>
    </div>
  </div>
</template>
