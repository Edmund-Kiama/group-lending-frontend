import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteElectionResponse {
  success: boolean
  message: string
}

const softDeleteElection = async (electionId: ObjectId): Promise<SoftDeleteElectionResponse> => {
  const { data } = await http.delete<SoftDeleteElectionResponse>(
    `/election/soft-delete/${electionId}`,
  )
  return data
}

export const useSoftDeleteElectionMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteElection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['elections'] })
    },
  })
}
