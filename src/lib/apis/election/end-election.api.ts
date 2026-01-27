import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { EndElectionResponse, ObjectId } from '@/lib/typings/index.typings'

const endElection = async (electionId: ObjectId): Promise<EndElectionResponse> => {
  const { data } = await http.delete<EndElectionResponse>(`/election/soft-delete/${electionId}`)
  return data
}

const endMultipleElections = async (electionIds: ObjectId[]): Promise<EndElectionResponse> => {
  const { data } = await http.post<EndElectionResponse>('/election/bulk/end', { electionIds })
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

export const useEndMultipleElectionsMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: endMultipleElections,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['elections'] })
    },
  })
}
