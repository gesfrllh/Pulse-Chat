import { api } from '~/api/index'
import type { ChatRoom, ChatMessage } from '~/types'
import type { SendMessagePayload } from '~/types/chat'

export const chatApi = {
  getRooms: () =>
    api.get<ChatRoom[]>('/rooms'),

  getMessages: (roomId: string) =>
    api.get<ChatMessage[]>(`/chat/rooms/${roomId}/messages`),

  getMessagesId: (messagesId: string) =>
    api.get<ChatMessage[]>(`/chat/messages/${messagesId}`),

  editMessage: (messageId: string, text: string) =>
    api.put<ChatMessage>(`/chat/messages/${messageId}`, { text }),

  sendMessage: (roomId: string, text: string) =>
    api.post<ChatMessage>('/chat/messages', { roomId, text } as SendMessagePayload),

  sendImageMessage: (roomId: string, image: string) =>
    api.post<ChatMessage>('/chat/messages', { roomId, image }),

  createRoom: (payload: {
    name: string
    description?: string
    type: 'PUBLIC' | 'PRIVATE'
    userIds: string[]
  }) =>
    api.post<ChatRoom>('/rooms', payload),

  deleteMessage: (messageId: string) =>
    api.delete<void>(`/chat/messages/${messageId}`),
}
