<script setup lang="ts">
import { useFeedsStore } from '~/stores/feeds'
import PulseStoryAvatar from './PulseStoryAvatar.vue'
import FeedPostCard from './FeedPostCard.vue'

const feeds = useFeedsStore()
</script>

<template>
  <div class="flex flex-col h-full w-full overflow-hidden">
    <div class="p-4 border-b border-white/5 bg-black/10 flex-shrink-0 hidden lg:block">
      <h2 class="font-bold text-xs text-slate-200">Feeds & stories</h2>
    </div>

    <div class="flex gap-3 p-3 border-b border-white/5 overflow-x-auto bg-ping-surface/10 flex-shrink-0">
      <PulseStoryAvatar v-for="pulse in feeds.pulses" :key="pulse.id" :pulse="pulse" />
    </div>

    <div class="flex-grow overflow-y-auto p-3 space-y-3">
      <FeedPostCard v-for="pulse in feeds.pulses" :key="pulse.id" :pulse="pulse" />
    </div>
  </div>
</template>
