export enum ConnectionStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  BLOCKED = 'BLOCKED'
}

export enum CircleType {
  CONNECTION = 'CONNECTION',
  CIRCLE = 'CIRCLE',
  INNER_CIRCLE = 'INNER_CIRCLE'
}

export enum MessageType {
  TEXT = 'TEXT',
  MEDIA = 'MEDIA',
  VOICE = 'VOICE',
  POLL = 'POLL',
  SYSTEM = 'SYSTEM'
}

export enum MessageStatus {
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  READ = 'READ'
}

export enum RoomType {
  PRIVATE = 'PRIVATE',
  PUBLIC = 'PUBLIC'
}

export enum RoomRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
  MUTED = 'MUTED'
}

export enum PulseType {
  NORMAL = 'NORMAL',
  PRIORITY = 'PRIORITY'
}
