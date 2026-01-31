// ============================================
// Group Meeting Types (from backend GroupMeeting model)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'

export interface MeetingInvitedUser {
  userId: ObjectId | User
  status: 'pending' | 'accepted' | 'declined'
}

export interface MeetingTime {
  from: Date | string
  to: Date | string
}

export interface GroupMeeting {
  _id: ObjectId
  location: string
  created_by: ObjectId | User
  invited: MeetingInvitedUser[]
  groupId: ObjectId | Group
  time: MeetingTime
  notes?: string
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Meeting with populated fields for display
export interface MeetingWithDetails extends GroupMeeting {
  groupDetails?: Group
  created_by: User
  invitedUsers?: Array<{
    userId: User
    status: 'pending' | 'accepted' | 'declined'
  }>
  isCreator?: boolean
  userResponse?: 'pending' | 'accepted' | 'declined'
  responseCounts?: {
    accepted: number
    declined: number
    pending: number
  }
}

// ============================================
// Meeting API Response Types
// ============================================

export interface MeetingListResponse {
  success: boolean
  data: GroupMeeting[]
  message?: string
}

export interface MeetingResponse {
  success: boolean
  data: GroupMeeting
  message?: string
}

export interface CreateMeetingRequest {
  location: string
  groupId: ObjectId
  time: MeetingTime
  invited?: ObjectId[] // Array of user IDs, empty = all group members
  notes?: string
}

export interface MeetingResponseRequest {
  meetingId: ObjectId
  status: 'accepted' | 'declined'
}

export interface MeetingResponseResponse {
  success: boolean
  data: GroupMeeting
  message?: string
}
