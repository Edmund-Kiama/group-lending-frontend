// ============================================
// Notification Types (from backend Notification model)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'

export interface Notification {
  _id: ObjectId
  userId: ObjectId | User
  type:
    | 'GROUP_CREATED'
    | 'GROUP_MEMBER_ADDED'
    | 'GROUP_INVITE_CREATED'
    | 'GROUP_INVITE_DECLINED'
    | 'GROUP_INVITE_ACCEPTED'
    | 'GROUP_MEETING_CREATED'
    | 'GROUP_MEETING_INVITATION'
    | 'GROUP_MEETING_ACCEPTED'
    | 'GROUP_MEETING_DECLINED'
    | 'POSITION_CREATED'
    | 'POSITION_DELETED'
    | 'ELECTION_CREATED'
    | 'ELECTION_DELETED'
    | 'CANDIDATE_NOMINATED'
    | 'USER_CREATION'
    | 'ADMIN_CREATION'
  message: string
  metadata?: {
    groupId?: ObjectId | Group
    meetingId?: ObjectId
    inviteId?: ObjectId
    positionId?: ObjectId
    electionId?: ObjectId
  }
  isRead: boolean
  createdAt?: Date | string
}

// ============================================
// Typing Indicator Types
// ============================================

import type { GroupMeeting } from './group-meeting-typings'

export interface TypingIndicator {
  userId: ObjectId | User
  groupId: ObjectId | GroupMeeting
  isTyping: boolean
}

// ============================================
// Notification API Types (from backend notification controller)
// ============================================

export interface NotificationListResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface UserNotificationsResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface MarkAsReadResponse {
  success: boolean
  data: Notification
  message?: string
}

export interface NotificationsByGroupResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface NotificationsByMeetingResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface NotificationsByInviteResponse {
  success: boolean
  data: Notification[]
  message?: string
}
