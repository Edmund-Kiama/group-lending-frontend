import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { EndElectionResponse, ObjectId } from '@/lib/typings/index.typings'

/**
 * End an election with vote calculation and leadership award
 * This endpoint:
 * 1. Calculates votes for each candidate in each position
 * 2. Finds the winner for each position (highest votes)
 * 3. Awards leadership role to each winner
 * 4. Soft deletes the election
 */
const endElection = async (electionId: ObjectId): Promise<EndElectionResponse> => {
  const { data } = await http.delete<EndElectionResponse>(`/election/${electionId}`)
  return data
}

export const useEndElectionMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: endElection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['elections'] })
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}
