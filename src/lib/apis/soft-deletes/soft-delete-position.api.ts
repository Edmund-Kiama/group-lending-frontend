import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeletePositionResponse {
  success: boolean
  message: string
}

const softDeletePosition = async (positionId: ObjectId): Promise<SoftDeletePositionResponse> => {
  const { data } = await http.delete<SoftDeletePositionResponse>(
    `/position/soft-delete/${positionId}`,
  )
  return data
}

export const useSoftDeletePositionMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeletePosition,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['positions'] })
    },
  })
}
