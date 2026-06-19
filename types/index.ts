export type CircleType = 'CONNECTION' | 'CIRCLE' | 'INNER_CIRCLE'
export type ContactFilter = 'ALL' | CircleType
export type ReceiptStatus = 'sent' | 'delivered' | 'read'
export type PulseType = 'PRIORITY' | 'NORMAL'
export type RoomType = 'PRIVATE' | 'PUBLIC'

export interface User {
  id: string,
  status: string,
  createdAt: string,
  user: PingUser,
  type?: string,
}

export interface ContactResponse extends Omit<User, 'user'> {
  contact: PingUser
}

export interface PingUser {
  id: string
  email: string
  displayName: string
  username: string
  pin: string
  avatarUrl: string
  bio: string
  circleType: CircleType
  mood: string
}

export interface MessageReaction {
  emoji: string
  count: number
}

export interface ReplyTo {
  id: string
  text: string
  senderId: string
  senderName: string
}

export interface ChatMessage {
  id: string
  senderId: string
  text: string
  time: string
  receipt: ReceiptStatus
  reactions?: MessageReaction[]
  replyTo?: ReplyTo
  image?: string
}

export interface ChatRoom {
  id: string
  name: string
  type: RoomType
  circleType?: CircleType
  avatarUrl?: string
  createdAt: string
  updateAt: string
  members: ChatRoomMembers[]
}

export interface ChatRoomMembers {
  id: string
  roomId: string
  userId: string
  role: 'OWNER' | 'MEMBER'
  user: PingUser
}

export interface PollOption {
  text: string
  votes: number
  votedBy: string[]
}

export interface Poll {
  id: string
  question: string
  options: PollOption[]
}

export interface PulseStory {
  id: string
  ownerId: string
  type: PulseType
  content: string
  views: number
}

export interface ConnectionRequest {
  id: string
  senderId: string
  status: string
  createdAt: string
  sender: PingUser
}

export interface PendingInvite {
  id: string
  senderName: string
  senderPin: string
  avatar: string
}

export type MyStatus = 'Available' | 'Busy'
