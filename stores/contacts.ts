import { defineStore } from 'pinia'
import type { ContactFilter, CircleType, User, PingUser, ContactResponse } from '~/types'
import { contactApi } from '~/api/contact'

export const useContactsStore = defineStore('contacts', () => {
  const filter = ref<ContactFilter>('ALL')
  const connections = ref<ContactResponse[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const contacts = computed(() =>
    connections.value.map(c => c.contact)
  )

  const filteredUsers = computed(() =>
    contacts.value.filter((u) => {
      if (filter.value === 'ALL') return true
      return u.circleType === filter.value
    })
  )

  async function fetchConnections() {
    loading.value = true
    error.value = null
    try {
      connections.value = await contactApi.getConnections()
      console.log(connections.value)
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  function getUser(userId: string): PingUser | undefined {
    return contacts.value.find(c => c.id === userId)
  }

  function getConnection(userId: string): ContactResponse | undefined {
    return connections.value.find(c => c.contact.id === userId)
  }

  function setFilter(newFilter: ContactFilter) {
    filter.value = newFilter
  }

  function updateCircleCategory(userId: string, type: ContactFilter | 'BLOCK') {
    const conn = connections.value.find(c => c.contact.id === userId)
    if (!conn) return
    if (type === 'BLOCK') {
      connections.value = connections.value.filter(c => c.contact.id !== userId)
      return
    }
    conn.contact.circleType = type as CircleType
  }

  return {
    filter,
    connections,
    contacts,
    filteredUsers,
    loading,
    error,
    fetchConnections,
    getUser,
    getConnection,
    setFilter,
    updateCircleCategory,
  }
})