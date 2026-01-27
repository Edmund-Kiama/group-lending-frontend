import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteCandidateResponse {
  success: boolean
  message: string
}

const softDeleteCandidate = async (candidateId: ObjectId): Promise<SoftDeleteCandidateResponse> => {
  const { data } = await http.delete<SoftDeleteCandidateResponse>(
    `/candidate/soft-delete/${candidateId}`,
  )
  return data
}

export const useSoftDeleteCandidateMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteCandidate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] })
    },
  })
}
