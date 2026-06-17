import { defineStore } from 'pinia'
import type { PulseStory } from '../types'

export const useFeedsStore = defineStore('feeds', () => {
  const pulses = ref<PulseStory[]>([
    {
      id: 'pulse-1',
      ownerId: 'user-1',
      type: 'PRIORITY',
      content: '✨ Pulse! updates verified and working on mobile frames.',
      views: 44,
    },
    {
      id: 'pulse-2',
      ownerId: 'user-2',
      type: 'NORMAL',
      content: 'Enjoying the nice sunset in the office rooftop garden.',
      views: 19,
    },
  ])

  const activePulse = ref<PulseStory | null>(null)

  function openPulse(pulse: PulseStory) {
    activePulse.value = pulse
  }

  function closePulse() {
    activePulse.value = null
  }

  return {
    pulses,
    activePulse,
    openPulse,
    closePulse,
  }
})
