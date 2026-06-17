<script setup lang="ts">
import { computed } from 'vue'
import type { Poll } from '~/types'
import { useChatStore } from '~/stores/chat'

const props = defineProps<{
  poll: Poll
  roomId: string
}>()

const chat = useChatStore()

const total = computed(() => props.poll.options.reduce((sum, o) => sum + o.votes, 0))

function pct(votes: number) {
  return total.value > 0 ? Math.round((votes / total.value) * 100) : 0
}

function vote(index: number) {
  chat.voteOnPoll(props.roomId, index)
}
</script>

<template>
  <div class="self-center my-4 w-[240px] bg-ping-purple/10 border border-ping-purple/30 rounded-2xl p-4.5">
    <div class="font-bold text-xs text-slate-200 mb-3.5 flex items-center gap-1.5">
      <i class="ph ph-chart-bar" /> {{ poll.question }}
    </div>

    <div
      v-for="(opt, idx) in poll.options"
      :key="idx"
      class="relative border border-white/5 rounded-xl p-2.5 mb-2 cursor-pointer overflow-hidden hover:bg-white/5 transition-all text-xs font-semibold"
      @click="vote(idx)"
    >
      <div class="absolute inset-y-0 left-0 bg-ping-blue/25 transition-all duration-300" :style="{ width: pct(opt.votes) + '%' }" />
      <div class="relative z-10 flex justify-between">
        <span>{{ opt.text }}</span>
        <span class="text-ping-blue">{{ pct(opt.votes) }}% ({{ opt.votes }})</span>
      </div>
    </div>

    <div class="text-[9px] text-slate-500 font-bold text-right mt-1">Total: {{ total }} votes</div>
  </div>
</template>
