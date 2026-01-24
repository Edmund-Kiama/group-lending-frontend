import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { ElectionWithDetails, ElectionResponse, ObjectId } from '@/lib/typings/index.typings'

export const fetchElectionById = async (electionId: ObjectId): Promise<ElectionWithDetails> => {
  const { data } = await http.get<ElectionResponse>(`/election/${electionId}`)
  return data.data
}

export const useElectionById = (electionId: ObjectId) => {
  return useQuery({
    queryKey: ['elections', electionId],
    queryFn: () => fetchElectionById(electionId),
    enabled: !!electionId,
  })
}
