import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Election, ElectionListResponse } from '@/lib/typings/index.typings'

const fetchElections = async (): Promise<Election[]> => {
  const { data } = await http.get<ElectionListResponse>('/election')
  return data.data
}

export const useElections = () => {
  return useQuery({
    queryKey: ['elections'],
    queryFn: fetchElections,
  })
}
