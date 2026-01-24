import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { ElectionResultsResponse, ObjectId } from '@/lib/typings/index.typings'

export const fetchVotesByElection = async (electionId: ObjectId) => {
  const { data } = await http.get<ElectionResultsResponse>(`/vote/election/${electionId}`)
  return data.data
}

export const useVotesByElection = (electionId: ObjectId) => {
  return useQuery({
    queryKey: ['votes', 'election', electionId],
    queryFn: () => fetchVotesByElection(electionId),
    enabled: !!electionId,
  })
}
