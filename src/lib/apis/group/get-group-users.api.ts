import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GroupMembersResponse, ObjectId } from '@/lib/typings/index.typings'

export const fetchGroupUsers = async (groupId: ObjectId) => {
  const { data } = await http.get<GroupMembersResponse>(`/group/${groupId}/members`)
  return data.data
}

export const useGroupUsers = (groupId: ObjectId) => {
  return useQuery({
    queryKey: ['groups', groupId, 'members'],
    queryFn: () => fetchGroupUsers(groupId),
    enabled: !!groupId,
  })
}
