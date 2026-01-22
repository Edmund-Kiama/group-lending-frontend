import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Group, GroupListResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchGroupsByCreator = async (userId: ObjectId): Promise<Group[]> => {
  const { data } = await http.get<GroupListResponse>(`/group/creator/${userId}`)
  return data.data
}

export const useGroupsByCreator = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['groups', 'creator', userId],
    queryFn: () => fetchGroupsByCreator(userId),
    enabled: !!userId,
  })
}
