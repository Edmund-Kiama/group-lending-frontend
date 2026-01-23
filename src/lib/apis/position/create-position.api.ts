import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { CreatePositionRequest, PositionResponse, Position } from '@/lib/typings/index.typings'

const createPosition = async (payload: CreatePositionRequest): Promise<Position> => {
  const { data } = await http.post<PositionResponse>('/position', payload)
  return data.data
}

export const useCreatePositionMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createPosition,
    onSuccess: () => {
      // Invalidate positions query
      queryClient.invalidateQueries({ queryKey: ['positions'] })
      // Invalidate elections query to update positionCount
      queryClient.invalidateQueries({ queryKey: ['elections'] })
    },
  })
}
