import { useQuery, useMutation } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  GroupMeeting,
  MeetingWithDetails,
  ObjectId,
  MeetingInvitedUser,
} from '@/lib/typings/index.typings'

export interface MeetingFilters {
  status?: 'all' | 'upcoming' | 'past' | 'my-invitations' | 'created-by-me'
  search?: string
  page?: number
  limit?: number
}

export interface MeetingResponseData {
  success: boolean
  data: GroupMeeting[]
  counts: {
    total: number
    upcoming: number
    past: number
    myInvitations: number
    createdByMe: number
  }
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
  message?: string
}

const fetchUserMeetings = async (
  userId: ObjectId,
  filters: MeetingFilters,
): Promise<MeetingResponseData> => {
  const params: Record<string, string> = {}

  if (filters.status && filters.status !== 'all') {
    params.status = filters.status
  }
  if (filters.search) {
    params.search = filters.search
  }
  if (filters.page) {
    params.page = String(filters.page)
  }
  if (filters.limit) {
    params.limit = String(filters.limit)
  }

  const queryString = new URLSearchParams(params).toString()
  const url = '/group-meeting/user/' + userId + '/groups' + (queryString ? '?' + queryString : '')

  const response = await http.get<MeetingResponseData>(url)
  return response.data
}

export const useUserMeetings = (userId: ObjectId, filters: () => MeetingFilters) => {
  return useQuery({
    queryKey: ['meetings', 'user', userId, filters],
    queryFn: () => fetchUserMeetings(userId, filters()),
    enabled: !!userId,
  })
}

// Meeting response transformation helper
export const transformMeetingWithDetails = (
  meeting: GroupMeeting,
  currentUserId: string,
): MeetingWithDetails => {
  const invitedArray = meeting.invited || []

  // Calculate response counts
  let acceptedCount = 0
  let declinedCount = 0
  let pendingCount = 0

  for (let i = 0; i < invitedArray.length; i++) {
    const inv = invitedArray[i]
    if (inv.status === 'accepted') {
      acceptedCount++
    } else if (inv.status === 'declined') {
      declinedCount++
    } else {
      pendingCount++
    }
  }

  const responseCounts = {
    accepted: acceptedCount,
    declined: declinedCount,
    pending: pendingCount,
  }

  // Determine if current user is the creator
  const createdById =
    typeof meeting.created_by === 'object' ? meeting.created_by._id : meeting.created_by
  const isCreator = createdById === currentUserId

  // Get current user's response status
  let userResponse: 'pending' | 'accepted' | 'declined' = 'pending'
  for (let i = 0; i < invitedArray.length; i++) {
    const inv = invitedArray[i]
    const userId = typeof inv.userId === 'object' ? inv.userId._id : inv.userId
    if (userId === currentUserId) {
      userResponse = inv.status || 'pending'
      break
    }
  }

  return {
    ...meeting,
    isCreator,
    userResponse,
    responseCounts,
  } as MeetingWithDetails
}

// ============================================
// Delete Meeting API Functions
// ============================================

// Delete a single meeting
const deleteMeeting = async (
  meetingId: string,
): Promise<{
  success: boolean
  message: string
  data: { _id: string }
}> => {
  const response = await http.delete<{
    success: boolean
    message: string
    data: { _id: string }
  }>('/group-meeting/' + meetingId)
  return response.data
}

// Delete multiple meetings
const deleteMultipleMeetings = async (
  meetingIds: string[],
): Promise<{
  success: boolean
  message: string
  deletedCount: number
}> => {
  const response = await http.delete<{
    success: boolean
    message: string
    deletedCount: number
  }>('/group-meeting/user/delete-multiple', { data: { meetingIds } })
  return response.data
}

export { deleteMeeting, deleteMultipleMeetings }
