import { ref, computed } from 'vue'

export interface ChatItem {
  id: string
  name: string
  lastMessage: string
  time: string
  avatar?: string
  unread?: number
  isOnline?: boolean
  color?: string
}

export function useChats() {
  const chats = ref<ChatItem[]>([])
  const selectedChatId = ref<string | null>(null)

  const selectedChat = computed(() => {
    if (!selectedChatId.value) return null
    return chats.value.find(c => c.id === selectedChatId.value) || null
  })

  const selectChat = (id: string) => {
    selectedChatId.value = id
  }

  const addChat = (chat: ChatItem) => {
    const exists = chats.value.find(c => c.id === chat.id)
    if (!exists) {
      chats.value.push(chat)
    }
  }

  const updateChat = (id: string, updates: Partial<ChatItem>) => {
    const chat = chats.value.find(c => c.id === id)
    if (chat) {
      Object.assign(chat, updates)
    }
  }

  const removeChat = (id: string) => {
    const index = chats.value.findIndex(c => c.id === id)
    if (index > -1) {
      chats.value.splice(index, 1)
    }
  }

  const loadChats = (newChats: ChatItem[]) => {
    chats.value = newChats
  }

  return {
    chats,
    selectedChatId,
    selectedChat,
    selectChat,
    addChat,
    updateChat,
    removeChat,
    loadChats
  }
}
