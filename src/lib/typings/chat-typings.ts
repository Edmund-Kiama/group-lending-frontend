// ============================================
// Chat Model Types (matching new backend schema)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'
import { Message } from './message-typings'

export interface Chat {
  _id: ObjectId
  type: 'direct' | 'group'
  groupId?: ObjectId | Group // Only for group chats
  lastMessageId?: ObjectId | null
  createdAt: Date | string
  updatedAt: Date | string
}

// Chat with populated fields for frontend display
export interface ChatWithDetails extends Chat {
  group?: Group // Populated group info (for group chats)
  participants?: Array<{
    userId: ObjectId | User
    joinedAt: Date | string
    unreadCount: number
  }>
  lastMessage?: MessagePreview
  unreadCount?: number
}

// Preview of the last message in a chat
export interface MessagePreview {
  id: ObjectId
  content?: string // Text content
  type: 'text' | 'image' | 'file' | 'voice'
  senderId: ObjectId | User
  createdAt: Date | string
}

// ============================================
// ChatParticipant Model Types (matching backend schema)
// ============================================

export interface ChatParticipant {
  _id: ObjectId
  conversationId: ObjectId | Chat
  userId: ObjectId | User
  unreadCount: number
  lastReadMessageId?: ObjectId | Message | null
  joinedAt: Date | string
  leftAt?: Date | string | null
}

// ============================================
// Chat/Conversation Types (UI display types)
// ============================================

export interface ChatMember {
  _id: ObjectId
  name: string
  avatar?: string
  role?: 'admin' | 'member' | 'moderator'
  status?: 'online' | 'offline' | 'away'
  joinedAt?: Date | string
}

// UI Chat type for display purposes (derived from backend Chat model)
export interface UIChat {
  _id: ObjectId
  groupId?: ObjectId | Group
  name: string // Display name (from Group or participant name)
  avatar: string // Group avatar URL or user avatar
  type: 'group' | 'direct'
  members?: ChatMember[] // Group members or participant info
  lastMessage?: {
    id: ObjectId
    content?: string // Text content
    type: 'text' | 'image' | 'file' | 'voice'
    senderId: ObjectId | User
    sender_name?: string
    createdAt: Date | string
  }
  lastMessageContent?: string // Preview text
  lastMessageTime?: string // Formatted time
  unreadCount?: number // Unread messages count
  isOnline?: boolean // Online status (for direct chats)
  createdAt?: Date | string
  updatedAt?: Date | string
}

// ============================================
// Chat API Types (from new backend chat controller)
// ============================================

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
