import { defineStore } from 'pinia'
import type { ChatMessage, ReplyTo } from '~/types'
import { chatApi } from '~/api/chat'
import { useAuthStore } from '~/stores/auth'
import Pusher from 'pusher-js'
import {
  type GetRoomDetailsResponse,
  type SendMessagePayload,
  type SendMessageResponse,
  type MessageWithDetails,
} from '~/types/types_claude'

type ApiMessage = SendMessageResponse | MessageWithDetails

function mapApiMessage(msg: ApiMessage): ChatMessage {
  return {
    id: msg.id,
    senderId: msg.senderId,
    text: msg.content,
    time: msg.createdAt,
    receipt: 'delivered',
  }
}

let pusher: Pusher | null = null

function getPusher() {
  if (typeof window === 'undefined') return null
  if (pusher) return pusher

  const config = useRuntimeConfig()
  const token = useCookie('access-token')

  pusher = new Pusher(config.public.pusherKey, {
    cluster: config.public.pusherCluster,
    forceTLS: true,
    authEndpoint: `${config.public.apiBase}/chat/pusher/auth`,
    auth: {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    },
  })

  pusher.connection.bind('connected', () => {
    console.log('[PUSHER] Connected')
  })
  pusher.connection.bind('disconnected', () => {
    console.log('[PUSHER] Disconnected')
  })
  pusher.connection.bind('error', (err: any) => {
    console.error('[PUSHER] Error', err)
  })

  return pusher
}

export const useChatStore = defineStore('chat', () => {
  const rooms = ref<GetRoomDetailsResponse[]>([])
  const messages = ref<Record<string, ChatMessage[]>>({})
  const activeRoomId = ref<string>('')
  const isTyping = ref(false)
  const replyToMessage = ref<ReplyTo | null>(null)

  const loading = ref(false)
  const error = ref<string | null>(null)

  const activeRoom = computed(() =>
    rooms.value.find(room => room.id === activeRoomId.value),
  )

  const activeMessages = computed(() => {
    if (!activeRoomId.value) return []
    const msgs = messages.value[activeRoomId.value] || []
    return [...msgs].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())
  })

  let channel: Pusher.Channel | null = null

  function subscribeRoom(roomId: string) {
    const p = getPusher()
    if (!p) return

    if (channel) {
      channel.unbind_all()
      p.unsubscribe(channel.name)
      channel = null
    }

    const chName = `private-chat-room.${roomId}`

    channel = p.subscribe(chName)

    channel.bind('App\\Events\\MessageSent', (data: any) => {
      console.log('[PUSHER] MessageSent event', data)
      const msg = data.message ?? data
      const auth = useAuthStore()
      if (msg.senderId === auth.user?.id || msg.sender_id === auth.user?.id) return

      if (!messages.value[roomId]) {
        messages.value[roomId] = []
      }
      const exists = messages.value[roomId].some(m => m.id === msg.id)
      if (!exists) {
        messages.value[roomId].push({
          id: msg.id,
          senderId: msg.senderId ?? msg.sender_id,
          text: msg.text ?? msg.content,
          time: msg.createdAt ?? msg.created_at ?? msg.time,
          receipt: 'delivered',
        })
        markAsRead(msg.id, roomId)
      }
    })

    channel.bind('pusher:subscription_succeeded', () => {
      console.log('[PUSHER] Subscribed to', chName)
    })
    channel.bind('pusher:subscription_error', (err: any) => {
      console.error('[PUSHER] Subscription failed', chName, err)
    })
  }

  function unsubscribeRoom() {
    if (channel) {
      const p = getPusher()
      if (p) {
        channel.unbind_all()
        p.unsubscribe(channel.name)
      }
      channel = null
    }
  }

  watch(activeRoomId, (newId, oldId) => {
    unsubscribeRoom()
    if (newId) {
      subscribeRoom(newId)
    }
  })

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
      messages.value[roomId] = msgs.map(mapApiMessage).sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function sendMessage(payload: SendMessagePayload) {
    try {
      const message = await chatApi.sendMessage(payload, activeRoomId.value)
      const roomId = activeRoomId.value
      if (!roomId) return

      if (!messages.value[roomId]) {
        messages.value[roomId] = []
      }
      messages.value[roomId].push(mapApiMessage(message))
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

  function markAsRead(messageId: string, roomId: string) {
    const roomMessages = messages.value[roomId]
    if (!roomMessages) return
    const msg = roomMessages.find(m => m.id === messageId)
    if (msg) {
        msg.receipt = 'read'
    }
  }

  function openConversation(roomId: string) {
    activeRoomId.value = roomId
    replyToMessage.value = null
    getRoom(roomId)
  }

  function sendTextMessage(payload: SendMessagePayload) {
    if (!activeRoomId.value) return
    sendMessage(payload)
  }

  async function sendPulseAlert(onSent?: () => void) {
    if (!activeRoomId.value) return
    try {
      const msg = await chatApi.sendMessage(
        { content: '🚨 [Pulse Alert] ', type: 'TEXT', parentMsgId: null },
        activeRoomId.value,
      )
      const roomId = activeRoomId.value
      if (!roomId) return
      if (!messages.value[roomId]) {
        messages.value[roomId] = []
      }
      messages.value[roomId].push(mapApiMessage(msg))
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
      const rid = activeRoomId.value
      const idx = messages.value[rid]?.findIndex(m => m.id === messageId)
      if (idx !== undefined && idx > -1) {
        messages.value[rid][idx] = mapApiMessage(updated)
      }
    } catch (e: any) {
      error.value = e.message
    }
  }

  return {
    rooms,
    messages,
    activeRoomId,
    activeRoom,
    activeMessages,
    isTyping,
    replyToMessage,
    loading,
    error,
    getRooms,
    getRoom,
    sendMessage,
    deleteMessage,
    setActiveRoom,
    openConversation,
    sendTextMessage,
    sendPulseAlert,
    setReplyTo,
    editMessage,
  }
})
