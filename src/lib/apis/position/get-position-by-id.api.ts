import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { PositionWithDetails, PositionResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchPositionById = async (positionId: ObjectId): Promise<PositionWithDetails> => {
  const { data } = await http.get<PositionResponse>(`/position/${positionId}`)
  return data.data
}

export const usePositionById = (positionId: ObjectId) => {
  return useQuery({
    queryKey: ['positions', positionId],
    queryFn: () => fetchPositionById(positionId),
    enabled: !!positionId,
  })
}
