import type { User } from './models';
import type { Profile } from './models';
import type { Connection } from './models';
import type { CircleMember } from './models';
import type { Room } from './models';
import type { RoomMember } from './models';
import type { Message } from './models';
import type { MessageReceipt } from './models';
import type { Reaction } from './models';
import type { Poll } from './models';
import type { PollVote } from './models';
import type { Pulse } from './models';
import { ConnectionStatus } from './enums';
import { CircleType } from './enums';
import { MessageType } from './enums';
import { MessageStatus } from './enums';
import { RoomType } from './enums';
import { RoomRole } from './enums';
import { PulseType } from './enums';

// Unified response envelope
export interface ApiResponseDto<T> {
  success: boolean;
  message: string;
  data?: T | null;
}

// User as returned by API (without sensitive DB-only fields)
export type ApiUser = Omit<User, 'passwordHash' | 'refreshToken'>;

// ========== AUTH MODULE ==========
// POST /auth/register
export interface RegisterPayload {
  email: string;
  password: string;
  displayName: string;
  username: string;
}

export interface RegisterResponse {
  user: ApiUser;
  accessToken: string;
  refreshToken: string;
}

// POST /auth/login
export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: ApiUser;
  accessToken: string;
  refreshToken: string;
}

// POST /auth/refresh
export interface RefreshTokenPayload {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

// POST /auth/google
export interface GoogleAuthPayload {
  googleId: string;
  email: string;
  displayName: string;
}

export interface GoogleAuthResponse {
  user: ApiUser;
  accessToken: string;
  refreshToken: string;
}

// ========== PROFILES MODULE ==========
// GET /profiles/me
export type GetMeResponse = Profile;

// PUT /profiles/me
export interface UpdateProfilePayload {
  displayName?: string;
  bio?: string;
  mood?: string;
  avatarUrl?: string;
}

// GET /profiles/:pin
export type GetByPinResponse = Profile;

// ========== CONNECTIONS MODULE ==========
// GET /connections
export interface ActiveConnection {
  id: string;
  status: ConnectionStatus;
  createdAt: string;
  contact: {
    id: string;
    email: string;
    displayName: string;
    username: string;
    pin: string;
    avatarUrl: string | null;
    bio: string | null;
    mood: string | null;
  };
}

// GET /connections/requests
export interface PendingRequest {
  id: string;
  type: 'incoming' | 'outgoing';
  status: ConnectionStatus;
  createdAt: string;
  user: {
    id: string;
    email: string;
    displayName: string;
    username: string;
    pin: string;
    avatarUrl: string | null;
    bio: string | null;
    mood: string | null;
  };
}

// POST /connections/request
export interface SendConnectionRequestPayload {
  pin: string;
}

export type SendConnectionRequestResponse = Connection;

// POST /connections/request/:id/accept
export type AcceptConnectionRequestResponse = Connection;

// POST /connections/request/:id/reject
export type RejectConnectionRequestResponse = Connection;

// POST /connections/block/:targetId
export type BlockUserResponse = Connection;

// ========== CIRCLES MODULE ==========
// GET /circles/members
export type GetCircleMembersResponse = CircleMember;

// PUT /circles/members
export interface UpdateCircleLevelPayload {
  memberId: string;
  circleType: CircleType;
}

export type UpdateCircleLevelResponse = CircleMember;

// ========== ROOMS & SPACES MODULE ==========
// GET /rooms
export type GetRoomsResponse = Room;

// POST /rooms
export interface CreateRoomPayload {
  name: string;
  description?: string;
  type: RoomType;
  userIds: string[];
}

export type CreateRoomResponse = Room;

// GET /rooms/:roomId
export interface GetRoomDetailsResponse extends Room {
  members: Array<RoomMember & {
    user: {
      email: string;
      profile: {
        displayName: string;
      };
    };
  }>;
  polls: Array<Poll & {
    votes: PollVote[];
  }>;
}

// POST /rooms/:roomId/polls
export interface CreatePollPayload {
  question: string;
  options: string[];
  expiresAt: string;
}

export type CreatePollResponse = Poll;

// POST /polls/:pollId/vote
export interface VoteInPollPayload {
  option: string;
}

export type VoteInPollResponse = PollVote;

// ========== CHAT MESSAGING MODULE ==========
// GET /chat/rooms/:roomId/messages
export interface MessageWithDetails extends Message {
  sender: {
    id: string;
    email: string;
    profile: {
      displayName: string;
      username: string;
      avatarUrl: string | null;
    };
  };
  parentMsg: Message | null;
  receipts: MessageReceipt[];
  reactions: Reaction[];
}

// POST /chat/rooms/:roomId/messages
export interface SendMessagePayload {
  content: string;
  type: string;
  parentMsgId?: string | null;
}

export interface SendMessageResponse extends Message {
  sender: {
    id: string;
    email: string;
    profile: {
      displayName: string;
      username: string;
      avatarUrl: string | null;
    };
  };
}

// PUT /chat/messages/:messageId
export interface EditMessagePayload {
  content: string;
}

export type EditMessageResponse = Message;

// DELETE /chat/messages/:messageId
export type DeleteMessageResponse = Message;

// POST /chat/messages/:messageId/read
export type MarkAsReadResponse = MessageReceipt[];

// POST /chat/messages/:messageId/reaction
export interface AddReactionPayload {
  emoji: string;
}

export type AddReactionResponse = Reaction;

// POST /chat/pusher/auth
export interface PusherAuthPayload {
  socket_id: string;
  channel_name: string;
}

export interface PusherAuthResponse {
  auth: string;
}

// ========== PULSE UPDATES MODULE ==========
// POST /pulses
export interface CreatePulsePayload {
  type: PulseType;
  content: string;
  mediaType?: string;
}

export type CreatePulseResponse = Pulse;

// GET /pulses/feed
export type GetPulseFeedResponse = Pulse;
