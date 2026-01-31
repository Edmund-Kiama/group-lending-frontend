// ============================================
// User API Response Types (from backend user controller)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'

export interface UserListResponse {
  success: boolean
  data: User[]
  message?: string
}

export interface UserResponse {
  success: boolean
  data: User
  message?: string
}

export interface UserMembershipResponse {
  success: boolean
  data: Array<{
    _id: ObjectId
    userId: ObjectId
    groupId: ObjectId
    joinedAt: Date | string
    role?: 'admin' | 'member'
    group?: Group
  }>
  message?: string
}

export interface DeleteUserResponse {
  success: boolean
  message: string
}

// ============================================
// Group API Additional Types (from backend group controller)
// ============================================

export interface GroupResponse {
  success: boolean
  data: Group
  message?: string
}

export interface GroupDetailsResponse {
  success: boolean
  data: import('./group-typings').GroupWithDetails
  message?: string
}

export interface GroupListResponse {
  success: boolean
  data: Group[]
  message?: string
}

export interface CreateGroupRequest {
  name: string
  description: string
}

export interface AddMemberRequest {
  users: ObjectId[]
  groupId: ObjectId
}

export interface GroupMembersResponse {
  success: boolean
  data: import('./group-member-typings').GroupMemberWithUser[]
  message?: string
}

export interface LeaveGroupResponse {
  success: boolean
  message: string
}

export interface DeleteGroupResponse {
  success: boolean
  message: string
}

export interface AddMemberResponse {
  success: boolean
  message: string
  addedCount: number
  skippedCount: number
}

export interface UserGroupMembership {
  _id: ObjectId
  userId: ObjectId
  groupId: ObjectId
  joinedAt: Date | string
  role?: 'admin' | 'member'
  group: {
    _id: ObjectId
    name: string
    description?: string
    memberCount: number
  }
}

export interface UserGroupMembershipResponse {
  success: boolean
  data: UserGroupMembership[]
  message?: string
}

export interface MembershipByUser {
  _id: ObjectId
  user: {
    id: ObjectId
    name: string
    email: string
    role?: string
  }
  group: {
    id: ObjectId
    name: string
    description?: string
    created_by: ObjectId
    memberCount: number
  }
}

export interface MembershipsByUserResponse {
  success: boolean
  data: MembershipByUser[]
  message?: string
}

export interface MembershipByCreator {
  membershipId: ObjectId
  user: {
    id: ObjectId
    name: string
    email: string
    role?: string
  }
  group: {
    id: ObjectId
    name: string
    description?: string
    created_by: ObjectId
    memberCount: number
  }
}

export interface MembershipsByCreatorResponse {
  success: boolean
  data: MembershipByCreator[]
  message?: string
}

export interface RemoveMemberResponse {
  success: boolean
  message: string
}
