import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { CreateElectionRequest, ElectionResponse, Election } from '@/lib/typings/index.typings'

const createElection = async (payload: CreateElectionRequest): Promise<Election> => {
  const { data } = await http.post<ElectionResponse>('/election', payload)
  return data.data
}

export const useCreateElectionMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createElection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['elections'] })
    },
  })
}
