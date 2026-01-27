import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteVoteResponse {
  success: boolean
  message: string
}

const softDeleteVote = async (voteId: ObjectId): Promise<SoftDeleteVoteResponse> => {
  const { data } = await http.delete<SoftDeleteVoteResponse>(`/vote/soft-delete/${voteId}`)
  return data
}

export const useSoftDeleteVoteMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteVote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['votes'] })
    },
  })
}
