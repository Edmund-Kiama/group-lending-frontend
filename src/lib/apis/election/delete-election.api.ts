import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { EndElectionResponse, ObjectId } from '@/lib/typings/index.typings'

const deleteElection = async (electionId: ObjectId): Promise<EndElectionResponse> => {
  const { data } = await http.delete<EndElectionResponse>(`/election/soft-delete/${electionId}`)
  return data
}

const deleteMultipleElections = async (electionIds: ObjectId[]): Promise<EndElectionResponse> => {
  const { data } = await http.post<EndElectionResponse>('/election/bulk/end', { electionIds })
  return data
}

export const useDeleteElectionMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteElection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['elections'] })
    },
  })
}

export const useDeleteMultipleElectionsMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteMultipleElections,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['elections'] })
    },
  })
}
