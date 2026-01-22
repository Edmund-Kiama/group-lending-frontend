import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Position, PositionListResponse } from '@/lib/typings/index.typings'

const fetchPositions = async (): Promise<Position[]> => {
  const { data } = await http.get<PositionListResponse>('/position')
  return data.data
}

export const usePositions = () => {
  return useQuery({
    queryKey: ['positions'],
    queryFn: fetchPositions,
  })
}
