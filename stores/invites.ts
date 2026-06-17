import { defineStore } from 'pinia'
import type { User } from '~/types'
import { contactApi } from '~/api/contact'

export const useInvitesStore = defineStore('invites', () => {
  const requests = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchRequests() {
    loading.value = true
    error.value = null
    try {
      requests.value = await contactApi.getRequests()
      console.log(requests.value)
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function acceptRequest(requestId: string) {
    try {
      await contactApi.acceptRequest(requestId)
      requests.value = requests.value.filter(r => r.id !== requestId)
    } catch (e: any) {
      error.value = e.message
    }
  }

  async function rejectRequest(requestId: string) {
    try {
      await contactApi.rejectRequest(requestId)
      requests.value = requests.value.filter(r => r.id !== requestId)
    } catch (e: any) {
      error.value = e.message
    }
  }

  async function sendRequest(pin: string) {
    if (!pin.trim()) return
    try {
      await contactApi.sendRequest(pin)
    } catch (e: any) {
      error.value = e.message
    }
  }

  return {
    requests,
    loading,
    error,
    fetchRequests,
    acceptRequest,
    rejectRequest,
    sendRequest,
  }
})