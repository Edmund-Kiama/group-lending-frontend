import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Group, GroupResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchGroupById = async (groupId: ObjectId): Promise<Group> => {
  const { data } = await http.get<GroupResponse>(`/group/${groupId}`)
  return data.data
}

export const useGroupById = (groupId: ObjectId) => {
  return useQuery({
    queryKey: ['groups', groupId],
    queryFn: () => fetchGroupById(groupId),
    enabled: !!groupId,
  })
}
