import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Election, ElectionWithDetails, ObjectId } from '@/lib/typings/index.typings'

export interface ElectionFilters {
  status?: 'all' | 'active' | 'upcoming' | 'ended' | 'created-by-me'
  search?: string
  page?: number
  limit?: number
}

export interface ElectionResponseData {
  success: boolean
  data: ElectionWithDetails[]
  counts: {
    total: number
    all: number
    active: number
    upcoming: number
    ended: number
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

const fetchUserElections = async (
  userId: ObjectId,
  filters: ElectionFilters,
): Promise<ElectionResponseData> => {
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
  const url = '/election/user/' + userId + '/groups' + (queryString ? '?' + queryString : '')

  const response = await http.get<ElectionResponseData>(url)
  return response.data
}

export const useUserElections = (userId: ObjectId, filters: () => ElectionFilters) => {
  return useQuery({
    queryKey: ['elections', 'user', userId, filters],
    queryFn: () => fetchUserElections(userId, filters()),
    enabled: !!userId,
  })
}

// Election response transformation helper
export const transformElectionWithDetails = (
  election: Election,
  currentUserId: string,
): ElectionWithDetails => {
  const now = new Date()
  const dateFrom = new Date(election.date_from as string)
  const dateTo = new Date(election.date_to as string)

  // Determine if current user is the creator
  const createdById =
    typeof election.created_by === 'object' ? election.created_by._id : election.created_by
  const isCreator = createdById === currentUserId

  // Calculate status
  let electionStatus: 'active' | 'upcoming' | 'ended' = 'upcoming'
  if (now > dateTo) {
    electionStatus = 'ended'
  } else if (now >= dateFrom && now <= dateTo) {
    electionStatus = 'active'
  }

  return {
    ...election,
    isCreator,
    isActive: electionStatus === 'active',
    isUpcoming: electionStatus === 'upcoming',
    isEnded: electionStatus === 'ended',
    status: electionStatus,
  } as ElectionWithDetails
}
