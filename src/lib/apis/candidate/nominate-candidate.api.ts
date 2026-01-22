import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  NominateCandidateRequest,
  CandidateResponse,
  Candidate,
} from '@/lib/typings/index.typings'

const nominateCandidate = async (payload: NominateCandidateRequest): Promise<Candidate> => {
  const { data } = await http.post<CandidateResponse>('/candidate', payload)
  return data.data
}

export const useNominateCandidateMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: nominateCandidate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] })
    },
  })
}
