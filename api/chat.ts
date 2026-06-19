import { api } from '~/api/index'
import type { ChatMessage } from '~/types'
import type {
  CreateRoomPayload,
  CreateRoomResponse,
  GetRoomDetailsResponse,
  MessageWithDetails,
  SendMessagePayload,
  SendMessageResponse,
} from '~/types/types_claude'

export const chatApi = {
  getRooms: () =>
    api.get<GetRoomDetailsResponse[]>('/rooms'),

  getMessages: (roomId: string) =>
    api.get<MessageWithDetails[]>(`/chat/rooms/${roomId}/messages`),

  readMessage: (messageId: string) =>
    api.get(`/chat/messages/${messageId}/read`),

  getMessagesId: (messagesId: string) =>
    api.get<MessageWithDetails[]>(`/chat/messages/${messagesId}`),

  editMessage: (messageId: string, text: string) =>
    api.put<MessageWithDetails>(`/chat/messages/${messageId}`, { text }),

  sendMessage: (payload: SendMessagePayload, roomsId: string) =>
    api.post<SendMessageResponse>(`/chat/rooms/${roomsId}/messages`, payload),

  sendImageMessage: (roomId: string, image: string) =>
    api.post<SendMessageResponse>('/chat/messages', { roomId, image }),

  createRoom: (payload: CreateRoomPayload) =>
    api.post<CreateRoomResponse>('/rooms', payload),

  deleteMessage: (messageId: string) =>
    api.delete<void>(`/chat/messages/${messageId}`),
}
