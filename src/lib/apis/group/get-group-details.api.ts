import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GroupWithDetails, GroupDetailsResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchGroupDetails = async (groupId: ObjectId): Promise<GroupWithDetails> => {
  const { data } = await http.get<GroupDetailsResponse>(`/group/${groupId}/details`)
  return data.data
}

export const useGroupDetails = (groupId: ObjectId) => {
  return useQuery({
    queryKey: ['groups', groupId, 'details'],
    queryFn: () => fetchGroupDetails(groupId),
    enabled: !!groupId,
  })
}
