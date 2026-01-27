import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { DeletePositionResponse, ObjectId } from '@/lib/typings/index.typings'

const deletePosition = async (positionId: ObjectId): Promise<DeletePositionResponse> => {
  const { data } = await http.delete<DeletePositionResponse>(`/position/soft-delete/${positionId}`)
  return data
}

export const useDeletePositionMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deletePosition,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['positions'] })
    },
  })
}
