import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { InviteWithDetails, ObjectId } from '@/lib/typings/index.typings'

export interface InviteFilters {
  type?: 'incoming' | 'outgoing' | 'all'
  status?: 'pending' | 'accepted' | 'declined' | 'all'
  search?: string
  page?: number
  limit?: number
}

export interface UserInvitesResponse {
  success: boolean
  data: InviteWithDetails[]
  counts: {
    total: number
    all: number
    incoming: number
    outgoing: number
    pending: number
    accepted: number
    declined: number
  }
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
  message?: string
}

const fetchUserInvites = async (
  userId: ObjectId,
  filters?: InviteFilters,
): Promise<UserInvitesResponse> => {
  const params: Record<string, string> = {}

  if (filters?.type && filters.type !== 'all') {
    params.type = filters.type
  }

  if (filters?.status && filters.status !== 'all') {
    params.status = filters.status
  }

  if (filters?.search) {
    params.search = filters.search
  }

  if (filters?.page) {
    params.page = String(filters.page)
  }

  if (filters?.limit) {
    params.limit = String(filters.limit)
  }

  const queryString = new URLSearchParams(params).toString()
  const url = '/group-invite/user/' + userId + (queryString ? '?' + queryString : '')

  const response = await http.get<UserInvitesResponse>(url)
  return response.data
}

export const useUserInvites = (
  userId: ObjectId,
  filters?: InviteFilters | (() => InviteFilters),
) => {
  return useQuery({
    queryKey: ['invites', 'user', userId, filters],
    queryFn: () => {
      if (typeof filters === 'function') {
        return fetchUserInvites(userId, filters())
      }
      return fetchUserInvites(userId, filters)
    },
    enabled: !!userId,
    staleTime: 30 * 1000,
  })
}

// Delete multiple invites
const deleteMultipleInvites = async (
  inviteIds: string[],
): Promise<{
  success: boolean
  message: string
  deletedCount: number
}> => {
  const response = await http.delete<{
    success: boolean
    message: string
    deletedCount: number
  }>('/group-invite/user/delete-multiple', { data: { inviteIds } })
  return response.data
}

export { deleteMultipleInvites }
