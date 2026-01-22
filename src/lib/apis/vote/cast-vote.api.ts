import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { VoteRequest, VoteResponse, Vote } from '@/lib/typings/index.typings'

const castVote = async (payload: VoteRequest): Promise<Vote> => {
  const { data } = await http.post<VoteResponse>('/vote', payload)
  return data.data
}

export const useCastVoteMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: castVote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['votes'] })
    },
  })
}
