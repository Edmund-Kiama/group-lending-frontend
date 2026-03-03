import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'

export interface GroupMember {
  _id: ObjectId
  userId: ObjectId | User
  groupId: ObjectId | Group
  joinedAt: Date | string
  role?: 'admin' | 'member'
}

export interface GroupMemberWithUser {
  _id: ObjectId
  user: User
  role: 'admin' | 'member'
  joinedAt: Date | string
}
