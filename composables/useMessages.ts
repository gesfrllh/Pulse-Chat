import { ref, nextTick } from 'vue'

export interface ChatMessage {
  id?: string
  text: string
  isOwn: boolean
  time: string
  userId?: string
  username?: string
}

export function useMessages() {
  const messages = ref<ChatMessage[]>([])
  const messagesContainer = ref<HTMLElement | null>(null)

  const addMessage = (text: string, isOwn: boolean) => {
    if (!text.trim()) return

    const now = new Date()
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    messages.value.push({
      id: `msg-${Date.now()}`,
      text,
      isOwn,
      time
    })

    scrollToBottom()
  }

  const scrollToBottom = async () => {
    await nextTick()
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  }

  const clearMessages = () => {
    messages.value = []
  }

  const removeMessage = (id: string) => {
    const index = messages.value.findIndex(m => m.id === id)
    if (index > -1) {
      messages.value.splice(index, 1)
    }
  }

  const loadMessages = (newMessages: ChatMessage[]) => {
    messages.value = newMessages
    scrollToBottom()
  }

  return {
    messages,
    messagesContainer,
    addMessage,
    scrollToBottom,
    clearMessages,
    removeMessage,
    loadMessages
  }
}
