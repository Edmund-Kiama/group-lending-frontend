import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GroupMemberWithUser, GroupMembersResponse } from '@/lib/typings/index.typings'

const fetchMemberships = async (): Promise<GroupMemberWithUser[]> => {
  const { data } = await http.get<GroupMembersResponse>('/group/memberships')
  return data.data
}

export const useMemberships = () => {
  return useQuery({
    queryKey: ['memberships'],
    queryFn: fetchMemberships,
  })
}
