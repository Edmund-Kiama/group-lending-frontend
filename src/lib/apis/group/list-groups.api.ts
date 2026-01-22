import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Group, GroupListResponse } from '@/lib/typings/index.typings'

const fetchGroups = async (): Promise<Group[]> => {
  const { data } = await http.get<GroupListResponse>('/group')
  return data.data
}

export const useGroups = () => {
  return useQuery({
    queryKey: ['groups'],
    queryFn: fetchGroups,
  })
}
