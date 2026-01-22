import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { EndElectionResponse, ObjectId } from '@/lib/typings/index.typings'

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
    },
  })
}
