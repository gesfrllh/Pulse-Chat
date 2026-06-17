export interface Message {
  id: string
  text: string
  senderId: string
  senderName: string
  roomId: string
  createdAt: string
}

export interface SendMessagePayload {
  text: string
  roomId: string
}

export interface ChatRoom {
  id: string
  name: string
  lastMessage?: string
  unread: number
}
