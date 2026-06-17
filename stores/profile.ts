import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { MyStatus } from '~/types'

export const useProfileStore = defineStore('profile', () => {
  const displayName = ref('Jane Doe')

  const avatar = ref(
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  )

  const pin = ref('8D72A1BF')

  const status = ref<MyStatus>('Available')

  const mood = ref('Live design sync')

  const statusLabel = computed(() =>
    status.value === 'Available'
      ? `Available (Mood: ${mood.value})`
      : 'Busy (No notifications)'
  )

  const isOnline = computed(
    () => status.value === 'Available'
  )

  /**
   * PUT /profiles/me
   */
  function updateStatus(newStatus: MyStatus) {
    status.value = newStatus
  }

  function updateMood(newMood: string) {
    mood.value = newMood
  }

  return {
    displayName,
    avatar,
    pin,
    status,
    mood,
    statusLabel,
    isOnline,
    updateStatus,
    updateMood,
  }
})