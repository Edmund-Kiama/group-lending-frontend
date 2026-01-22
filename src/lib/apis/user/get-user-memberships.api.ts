import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { UserMembershipResponse } from '@/lib/typings/index.typings'
import type { ObjectId } from '@/lib/typings/index.typings'

const fetchUserMemberships = async (userId: ObjectId) => {
  const { data } = await http.get<UserMembershipResponse>(`/user/memberships/${userId}`)
  return data.data
}

export const useUserMemberships = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['users', userId, 'memberships'],
    queryFn: () => fetchUserMemberships(userId),
    enabled: !!userId,
  })
}
