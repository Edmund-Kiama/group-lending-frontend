import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { User, ObjectId } from '@/lib/typings/index.typings'

// User profile response type matching backend response
export interface UserProfileResponse {
  success: boolean
  data: {
    user: User
    stats: UserStats
    activitySummary: ActivitySummaryItem[]
  }
  message?: string
}

// User statistics type matching backend response
export interface UserStats {
  groupsJoined: number
  groupsCreated: number
  groupsAdminOf: number
  groupsModeratorOf: number
  meetingsHosted: number
  meetingsAttended: number
  meetingsPending: number
  meetingsDeclined: number
  electionsVoted: number
  electionsWon: number
  electionsActive: number
  positionsApplied: number
  messagesSent: number
  chatsActive: number
  groupsInvited: number
  totalNotifications: number
  unreadNotifications: number
  readNotifications: number
  invitesSent: number
  invitesAccepted: number
  invitesDeclined: number
  invitesPending: number
  incomingInvitesPending: number
}

// Activity summary item type
export interface ActivitySummaryItem {
  label: string
  value: number
  color: string
  breakdown?: string
}

// Fetch user profile with stats
const fetchUserProfile = async (): Promise<UserProfileResponse> => {
  const { data } = await http.get<UserProfileResponse>('/user/profile')
  return data
}

// Get current user's profile with all statistics
export const useUserProfile = () => {
  return useQuery({
    queryKey: ['user', 'profile'],
    queryFn: fetchUserProfile,
  })
}

// Public profile response type
export interface PublicProfileResponse {
  success: boolean
  data: {
    _id: ObjectId
    name: string
    avatar?: string
    role: 'admin' | 'member'
    status?: 'online' | 'offline' | 'away'
    bio?: string
    isVerified?: boolean
    createdAt?: Date | string
    stats: {
      groupsJoined: number
      groupsCreated: number
      meetingsAttended: number
      electionsVoted: number
    }
  }
  message?: string
}

// Fetch public profile by userId
const fetchPublicProfile = async (userId: ObjectId): Promise<PublicProfileResponse> => {
  const { data } = await http.get<PublicProfileResponse>(`/user/profile/${userId}`)
  return data
}

// Get public profile of another user
export const usePublicProfile = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['user', 'publicProfile', userId],
    queryFn: () => fetchPublicProfile(userId),
    enabled: !!userId,
  })
}
