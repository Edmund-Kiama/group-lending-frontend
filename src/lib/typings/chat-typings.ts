import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'
import { Message } from './message-typings'

export interface Chat {
  _id: ObjectId
  type: 'direct' | 'group'
  groupId?: ObjectId | Group
  lastMessageId?: ObjectId | null
  createdAt: Date | string
  updatedAt: Date | string
}

export interface ChatWithDetails extends Chat {
  group?: Group
  participants?: Array<{
    userId: ObjectId | User
    joinedAt: Date | string
    unreadCount: number
  }>
  lastMessage?: MessagePreview
  unreadCount?: number
}

export interface MessagePreview {
  id: ObjectId
  content?: string
  type: 'text' | 'image' | 'file' | 'voice'
  senderId: ObjectId | User
  createdAt: Date | string
}

export interface ChatParticipant {
  _id: ObjectId
  conversationId: ObjectId | Chat
  userId: ObjectId | User
  unreadCount: number
  lastReadMessageId?: ObjectId | Message | null
  joinedAt: Date | string
  leftAt?: Date | string | null
}

export interface ChatMember {
  _id: ObjectId
  name: string
  avatar?: string
  role?: 'admin' | 'member' | 'moderator'
  status?: 'online' | 'offline' | 'away'
  joinedAt?: Date | string
}

export interface UIChat {
  _id: ObjectId
  groupId?: ObjectId | Group
  name: string
  avatar: string
  type: 'group' | 'direct'
  members?: ChatMember[]
  lastMessage?: {
    id: ObjectId
    content?: string
    type: 'text' | 'image' | 'file' | 'voice'
    senderId: ObjectId | User
    sender_name?: string
    createdAt: Date | string
  }
  lastMessageContent?: string
  lastMessageTime?: string
  unreadCount?: number
  isOnline?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface CreateChatRequest {
  type: 'direct' | 'group'
  groupId?: ObjectId
  participantIds?: ObjectId[]
}

export interface CreateChatResponse {
  success: boolean
  data: Chat
  message?: string
}

export interface ChatListResponse {
  success: boolean
  data: UIChat[]
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface GetChatByIdResponse {
  success: boolean
  data: UIChat
  message?: string
}

export interface DeleteChatResponse {
  success: boolean
  message: string
}

export interface AddParticipantRequest {
  userId: ObjectId
}

export interface AddParticipantResponse {
  success: boolean
  message: string
}
