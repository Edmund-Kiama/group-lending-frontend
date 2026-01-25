import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { UserListResponse, ObjectId } from '@/lib/typings/index.typings'

export const fetchNonGroupMembers = async (groupId: ObjectId) => {
  const { data } = await http.get<UserListResponse>(`/group/${groupId}/non-members`)
  return data.data
}

export const useNonGroupMembers = (groupId: ObjectId) => {
  return useQuery({
    queryKey: ['groups', groupId, 'non-members'],
    queryFn: () => fetchNonGroupMembers(groupId),
    enabled: !!groupId,
  })
}
