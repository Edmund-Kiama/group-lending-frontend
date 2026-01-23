import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Position, PositionListResponse, ObjectId } from '@/lib/typings/index.typings'

export const fetchElectionPositions = async (electionId: ObjectId): Promise<Position[]> => {
  const { data } = await http.get<PositionListResponse>(`/election/positions/${electionId}`)
  return data.data
}

export const useElectionPositions = (electionId: ObjectId) => {
  return useQuery({
    queryKey: ['elections', electionId, 'positions'],
    queryFn: () => fetchElectionPositions(electionId),
    enabled: !!electionId,
  })
}
