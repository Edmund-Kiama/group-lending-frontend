// ============================================
// Group Invite Types (from backend GroupInvite model)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'

export interface GroupInvite {
  _id: ObjectId
  senderId: ObjectId | User
  receiverId: ObjectId | User
  groupId: ObjectId | Group
  status: 'pending' | 'accepted' | 'declined'
  message?: string
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Invite with populated fields for display
export interface InviteWithDetails extends GroupInvite {
  senderDetails?: User
  receiverDetails?: User
  groupDetails?: Group
  isIncoming?: boolean // true if current user is receiver
  isOutgoing?: boolean // true if current user is sender
}

// ============================================
// Invite API Response Types
// ============================================

export interface InviteListResponse {
  success: boolean
  data: GroupInvite[]
  message?: string
}

export interface InviteResponse {
  success: boolean
  data: GroupInvite
  message?: string
}

export interface CreateInviteRequest {
  receiverId: ObjectId
  groupId: ObjectId
  message?: string
}

export interface InviteResponseRequest {
  groupInviteId: ObjectId
  status: 'accepted' | 'declined'
}

export interface InviteResponseResponse {
  success: boolean
  data: GroupInvite
  message?: string
}

// ============================================
// Group Invite API Types (from backend group-invite controller)
// ============================================

export interface InvitesSentResponse {
  success: boolean
  data: InviteWithDetails[]
  message?: string
}

export interface InvitesReceivedResponse {
  success: boolean
  data: InviteWithDetails[]
  message?: string
}

export interface CancelInviteResponse {
  success: boolean
  message: string
}
