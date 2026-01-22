import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Candidate, CandidateListResponse } from '@/lib/typings/index.typings'

const fetchCandidates = async (): Promise<Candidate[]> => {
  const { data } = await http.get<CandidateListResponse>('/candidate')
  return data.data
}

export const useCandidates = () => {
  return useQuery({
    queryKey: ['candidates'],
    queryFn: fetchCandidates,
  })
}
