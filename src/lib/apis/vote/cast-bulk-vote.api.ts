import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { Vote, VoteRequest } from '@/lib/typings/index.typings'

export interface BulkVoteRequest {
  electionId: string
  votes: Array<{
    positionId: string
    candidateId: string
  }>
}

export interface BulkVoteResponse {
  success: boolean
  message: string
  data: Vote[]
}

const castBulkVotes = async (payload: BulkVoteRequest): Promise<Vote[]> => {
  const { data } = await http.post<BulkVoteResponse>('/vote/bulk', payload)
  return data.data
}

export const useCastBulkVoteMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: castBulkVotes,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['votes'] })
    },
  })
}
