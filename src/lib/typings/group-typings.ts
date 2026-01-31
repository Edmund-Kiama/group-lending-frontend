// ============================================
// Group Types (from backend Group model)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'

export interface Group {
  _id: ObjectId
  name: string
  avatar?: string
  description?: string
  createdBy: ObjectId | User
  memberCount?: number
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Group with comprehensive details for display
export interface GroupWithDetails {
  _id: ObjectId
  name: string
  avatar?: string
  description?: string
  createdBy: User
  createdAt: Date | string
  updatedAt?: Date | string
  memberCount: number
  members: import('./group-member-typings').GroupMemberWithUser[]
  isCreator: boolean
  isMember: boolean
}
