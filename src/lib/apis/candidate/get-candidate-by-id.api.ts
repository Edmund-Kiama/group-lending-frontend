import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { CandidateWithDetails, CandidateResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchCandidateById = async (candidateId: ObjectId): Promise<CandidateWithDetails> => {
  const { data } = await http.get<CandidateResponse>(`/candidate/${candidateId}`)
  return data.data
}

export const useCandidateById = (candidateId: ObjectId) => {
  return useQuery({
    queryKey: ['candidates', candidateId],
    queryFn: () => fetchCandidateById(candidateId),
    enabled: !!candidateId,
  })
}
