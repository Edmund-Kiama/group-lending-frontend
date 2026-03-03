import type { ObjectId } from './base.typings'

export interface User {
  _id: string
  name: string
  email: string
  avatar?: string
  status?: 'online' | 'offline' | 'away'
  role: 'admin' | 'member'
  bio?: string
  phone?: string
  isVerified?: boolean
  lastActive?: Date | string
  privacySettings?: {
    profileVisibility: 'public' | 'members' | 'private'
    showOnlineStatus: boolean
    allowFriendRequests: boolean
    showActivityStatus: boolean
  }
  notificationPreferences?: {
    emailEnabled: boolean
    pushEnabled: boolean
    types: {
      GROUP_CREATED: boolean
      GROUP_MEMBER_ADDED: boolean
      GROUP_INVITE_CREATED: boolean
      GROUP_INVITE_DECLINED: boolean
      GROUP_INVITE_ACCEPTED: boolean
      GROUP_MEETING_CREATED: boolean
      GROUP_MEETING_INVITATION: boolean
      GROUP_MEETING_ACCEPTED: boolean
      GROUP_MEETING_DECLINED: boolean
      POSITION_CREATED: boolean
      POSITION_DELETED: boolean
      ELECTION_CREATED: boolean
      ELECTION_DELETED: boolean
      CANDIDATE_NOMINATED: boolean
      USER_CREATION: boolean
      ADMIN_CREATION: boolean
    }
  }
  themePreferences?: {
    accentColor: 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'pink'
    isDark: boolean
  }
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface CurrentUser {
  _id: ObjectId
  name: string
  avatar: string
  email: string
  status: 'online' | 'offline' | 'away'
  role: 'member' | 'admin'
}
