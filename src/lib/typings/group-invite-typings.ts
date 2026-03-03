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

export interface InviteWithDetails extends GroupInvite {
  senderDetails?: User
  receiverDetails?: User
  groupDetails?: Group
  isIncoming?: boolean
  isOutgoing?: boolean
}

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
