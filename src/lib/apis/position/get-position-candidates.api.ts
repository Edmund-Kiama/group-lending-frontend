import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { CandidateWithDetails, ObjectId } from '@/lib/typings/index.typings'

interface PositionCandidatesResponse {
  success: boolean
  data: CandidateWithDetails[]
  message?: string
}

const fetchPositionCandidates = async (positionId: ObjectId): Promise<CandidateWithDetails[]> => {
  const { data } = await http.get<PositionCandidatesResponse>(`/position/candidates/${positionId}`)
  return data.data
}

export const usePositionCandidates = (positionId: ObjectId) => {
  return useQuery({
    queryKey: ['positions', positionId, 'candidates'],
    queryFn: () => fetchPositionCandidates(positionId),
    enabled: !!positionId,
  })
}
