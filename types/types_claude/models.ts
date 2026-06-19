import { ConnectionStatus } from './enums';
import { CircleType } from './enums';
import { MessageType } from './enums';
import { MessageStatus } from './enums';
import { RoomType } from './enums';
import { RoomRole } from './enums';
import { PulseType } from './enums';

// 1. User
export interface User {
  id: string;
  email: string;
  passwordHash: string | null;
  googleId: string | null;
  refreshToken: string | null;
  createdAt: string;
  updatedAt: string;
  profile: Profile;
}

// 2. Profile
export interface Profile {
  id: string;
  userId: string;
  displayName: string;
  username: string;
  pin: string;
  avatarUrl: string | null;
  bio: string | null;
  mood: string | null;
  createdAt: string;
  updatedAt: string;
}

// 3. Connection
export interface Connection {
  id: string;
  senderId: string;
  receiverId: string;
  status: ConnectionStatus;
  createdAt: string;
  updatedAt: string;
}

// 4. CircleMember
export interface CircleMember {
  id: string;
  ownerId: string;
  memberId: string;
  circleType: CircleType;
  createdAt: string;
}

// 5. Room
export interface Room {
  id: string;
  name: string;
  description: string | null;
  type: RoomType;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

// 6. RoomMember
export interface RoomMember {
  id: string;
  roomId: string;
  userId: string;
  role: RoomRole;
  createdAt: string;
}

// 7. Message
export interface Message {
  id: string;
  roomId: string;
  senderId: string;
  parentMsgId: string | null;
  type: MessageType;
  content: string;
  metadata: any | null;
  isEdited: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// 8. MessageReceipt
export interface MessageReceipt {
  id: string;
  messageId: string;
  userId: string;
  status: MessageStatus;
  updatedAt: string;
}

// 9. Reaction
export interface Reaction {
  id: string;
  messageId: string;
  userId: string;
  emoji: string;
  createdAt: string;
}

// 10. Poll
export interface Poll {
  id: string;
  roomId: string;
  question: string;
  options: string[];
  expiresAt: string;
  createdAt: string;
}

// 11. PollVote
export interface PollVote {
  id: string;
  pollId: string;
  userId: string;
  option: string;
  createdAt: string;
}

// 12. Pulse
export interface Pulse {
  id: string;
  ownerId: string;
  type: PulseType;
  content: string;
  mediaType: string | null;
  expiresAt: string;
  createdAt: string;
}

// 13. PulseView
export interface PulseView {
  id: string;
  pulseId: string;
  viewerId: string;
  viewedAt: string;
}

// 14. DeviceToken
export interface DeviceToken {
  id: string;
  userId: string;
  token: string;
  os: string;
  createdAt: string;
}
