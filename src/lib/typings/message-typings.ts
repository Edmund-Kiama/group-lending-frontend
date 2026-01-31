// ============================================
// Message Model Types (matching new backend schema)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Chat } from './chat-typings'

export interface Message {
  _id?: ObjectId
  conversationId: ObjectId | Chat
  senderId: ObjectId | User
  type: 'text' | 'image' | 'file' | 'voice'
  text?: string | null
  mediaUrl?: string | null
  isDeleted?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Message with sender details for frontend display
export interface MessageWithDetails extends Message {
  senderDetails?: User
  isOwnMessage?: boolean
}

// ============================================
// API Response Types
// ============================================

export interface ChatMessagesResponse {
  success: boolean
  data: Message[]
  conversationId: ObjectId
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// ============================================
// Message API Types (from new backend message controller)
// ============================================

export interface SendMessageRequest {
  conversationId?: ObjectId
  recipientId?: ObjectId
  type?: 'text' | 'image' | 'file' | 'voice'
  text?: string
  mediaUrl?: string
}

export interface SendMessageResponse {
  success: boolean
  data: Message
  message?: string
}

export interface GetMessagesResponse {
  success: boolean
  data: MessageWithDetails[]
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface MarkMessagesAsReadResponse {
  success: boolean
  message: string
}

export interface GetUnreadCountResponse {
  success: boolean
  data: {
    unreadCount: number
    lastReadMessageId?: ObjectId
  }
}

export interface SearchMessagesResponse {
  success: boolean
  data: MessageWithDetails[]
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}
