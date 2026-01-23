import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  CandidateWithDetails,
  CandidateListResponse,
  ObjectId,
} from '@/lib/typings/index.typings'

export const fetchElectionCandidates = async (
  electionId: ObjectId,
): Promise<CandidateWithDetails[]> => {
  const { data } = await http.get<CandidateListResponse>(`/candidate/election/${electionId}`)
  return data.data
}

export const useElectionCandidates = (electionId: ObjectId) => {
  return useQuery({
    queryKey: ['candidates', 'election', electionId],
    queryFn: () => fetchElectionCandidates(electionId),
    enabled: !!electionId,
  })
}
