import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { MembershipsByCreatorResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchMembershipsByCreator = async (userId: ObjectId) => {
  const { data } = await http.get<MembershipsByCreatorResponse>(
    `/group/memberships/creator/${userId}`,
  )
  return data.data
}

export const useMembershipsByCreator = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['memberships', 'creator', userId],
    queryFn: () => fetchMembershipsByCreator(userId),
    enabled: !!userId,
  })
}
