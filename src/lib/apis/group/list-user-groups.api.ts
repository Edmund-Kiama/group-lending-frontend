import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { UserGroupMembershipResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchUserGroups = async (userId: ObjectId) => {
  const { data } = await http.get<UserGroupMembershipResponse>(`/group/user/${userId}/groups`)
  return data.data
}

export const useUserGroups = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['groups', 'user', userId],
    queryFn: () => fetchUserGroups(userId),
    enabled: !!userId,
  })
}
