import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { MembershipsByUserResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchMembershipsByUser = async (userId: ObjectId) => {
  const { data } = await http.get<MembershipsByUserResponse>(`/group/memberships/user/${userId}`)
  return data.data
}

export const useMembershipsByUser = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['memberships', 'user', userId],
    queryFn: () => fetchMembershipsByUser(userId),
    enabled: !!userId,
  })
}
