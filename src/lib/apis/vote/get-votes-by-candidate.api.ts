import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface VotesByCandidateResponse {
  success: boolean
  data: {
    candidate: {
      _id: ObjectId
      name: string
      nominated_by: {
        _id: ObjectId
        name: string
      }
    }
    position: {
      _id: ObjectId
      position: string
    }
    total_votes: number
  }
  message?: string
}

const fetchVotesByCandidate = async (candidateId: ObjectId) => {
  const { data } = await http.get<VotesByCandidateResponse>(`/vote/candidate/${candidateId}`)
  return data.data
}

export const useVotesByCandidate = (candidateId: ObjectId) => {
  return useQuery({
    queryKey: ['votes', 'candidate', candidateId],
    queryFn: () => fetchVotesByCandidate(candidateId),
    enabled: !!candidateId,
  })
}
