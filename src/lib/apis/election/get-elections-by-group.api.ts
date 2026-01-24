import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Election, ElectionListResponse } from '@/lib/typings/index.typings'

export const fetchElectionsByGroup = async (groupId: string): Promise<Election[]> => {
  const { data } = await http.get<ElectionListResponse>(`/election?groupId=${groupId}`)
  return data.data
}

export const useElectionsByGroup = (groupId: string) => {
  return useQuery({
    queryKey: ['elections', 'group', groupId],
    queryFn: () => fetchElectionsByGroup(groupId),
    enabled: Boolean(groupId),
  })
}
