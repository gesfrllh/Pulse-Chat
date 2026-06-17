import { defineStore } from 'pinia'
import type { ChatMessage, ChatRoom, Poll, ReplyTo } from '~/types'
import { chatApi } from '~/api/chat'

export const useChatStore = defineStore('chat', () => {
  const rooms = ref<ChatRoom[]>([])
  const messages = ref<Record<string, ChatMessage[]>>({})
  const polls = ref<Record<string, Poll>>({})

  const activeRoomId = ref<string | null>(null)
  const isTyping = ref(false)
  const replyToMessage = ref<ReplyTo | null>(null)

  const loading = ref(false)
  const error = ref<string | null>(null)

  const activeRoom = computed(() =>
    rooms.value.find(room => room.id === activeRoomId.value)
  )

  const activeMessages = computed(() => {
    if (!activeRoomId.value) return []
    return messages.value[activeRoomId.value] || []
  })

  const activePoll = computed(() => {
    if (!activeRoomId.value) return undefined
    return polls.value[activeRoomId.value]
  })

  // --- Pusher integration ---
  const { bind: pusherBind, unsubscribe: pusherUnsubscribe } = usePusher()

  watch(activeRoomId, (newId, oldId) => {
    if (oldId) {
      pusherUnsubscribe(`chat-room.${oldId}`)
    }
    if (newId) {
      pusherBind(`chat-room.${newId}`, 'App\\Events\\MessageSent', (data: any) => {
        const roomId = activeRoomId.value
        console.log('onPusher', roomId)
        if (!roomId || !data?.message) return
        if (!messages.value[roomId]) {
          messages.value[roomId] = []
        }
        const exists = messages.value[roomId].some(m => m.id === data.message.id)
        if (!exists) {
          messages.value[roomId].push({
            id: data.message.id,
            senderId: data.message.sender_id,
            text: data.message.text,
            time: data.message.created_at ?? data.message.time,
            receipt: 'delivered',
            image: data.message.image,
          })
        }
      })

      pusherBind(`chat-room.${newId}`, 'App\\Events\\UserTyping', (data: any) => {
        isTyping.value = data?.typing ?? false
      })
    }
  })

  async function initializeChatWithContact(
    userId: string,
    displayName: string
  ) {
    const room = await chatApi.createRoom({
      name: displayName,
      type: 'PRIVATE',
      userIds: [userId],
    })

    rooms.value.unshift(room)

    activeRoomId.value = room.id

    messages.value[room.id] = []

    return room.id
  }

  function addIncomingMessage(roomId: string, msg: ChatMessage) {
    if (!messages.value[roomId]) {
      messages.value[roomId] = []
    }
    const exists = messages.value[roomId].some(m => m.id === msg.id)
    if (!exists) {
      messages.value[roomId].push(msg)
    }
  }

  // --- API methods ---
  async function getRooms() {
    loading.value = true
    try {
      rooms.value = await chatApi.getRooms()
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function getRoom(roomId: string) {
    loading.value = true
    try {
      const msgs = await chatApi.getMessages(roomId)
      activeRoomId.value = roomId
      console.log(activeRoomId.value)
      messages.value[roomId] = msgs
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function sendMessage(roomId: string, text: string) {
    try {
      const message = await chatApi.sendMessage(roomId, text)
      addIncomingMessage(roomId, message)
    } catch (e: any) {
      error.value = e.message
    }
  }

  async function deleteMessage(messageId: string, roomId?: string) {
    const rid = roomId ?? activeRoomId.value
    if (!rid) return
    try {
      await chatApi.deleteMessage(messageId)
      messages.value[rid] = messages.value[rid].filter(msg => msg.id !== messageId)
    } catch (e: any) {
      error.value = e.message
    }
  }

  function setActiveRoom(roomId: string) {
    activeRoomId.value = roomId
  }

  // --- Convenience methods (used by components) ---
  function openConversation(roomId: string) {
    console.log(roomId)
    activeRoomId.value = roomId
    replyToMessage.value = null
    getRoom(roomId)
  }

  function sendTextMessage(text: string) {
    if (!activeRoomId.value || !text.trim()) return
    sendMessage(activeRoomId.value, text)
  }

  async function sendImageMessage(image: string) {
    if (!activeRoomId.value) return
    try {
      const msg = await chatApi.sendImageMessage(activeRoomId.value, image)
      addIncomingMessage(activeRoomId.value, msg)
    } catch (e: any) {
      error.value = e.message
    }
  }

  async function sendPulseAlert(onSent?: () => void) {
    if (!activeRoomId.value) return
    try {
      const msg = await chatApi.sendMessage(activeRoomId.value, '🚨 [Pulse Alert] ')
      addIncomingMessage(activeRoomId.value, msg)
      onSent?.()
    } catch (e: any) {
      error.value = e.message
    }
  }

  function setReplyTo(reply: ReplyTo | null) {
    replyToMessage.value = reply
  }

  async function editMessage(messageId: string, text: string) {
    if (!activeRoomId.value) return
    try {
      const updated = await chatApi.editMessage(messageId, text)
      const idx = messages.value[activeRoomId.value]?.findIndex(m => m.id === messageId)
      if (idx !== undefined && idx > -1) {
        messages.value[activeRoomId.value][idx] = updated
      }
    } catch (e: any) {
      error.value = e.message
    }
  }

  return {
    rooms,
    messages,
    polls,
    activeRoomId,
    activeRoom,
    activeMessages,
    activePoll,
    isTyping,
    replyToMessage,
    loading,
    error,
    getRooms,
    getRoom,
    initializeChatWithContact,
    sendMessage,
    deleteMessage,
    setActiveRoom,
    openConversation,
    sendTextMessage,
    sendImageMessage,
    sendPulseAlert,
    setReplyTo,
    editMessage,
  }
})