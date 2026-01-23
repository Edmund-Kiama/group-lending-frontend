import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GroupWithDetails, GroupDetailsResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchGroupDetails = async (groupId: ObjectId): Promise<GroupWithDetails> => {
  const { data } = await http.get<GroupDetailsResponse>(`/group/${groupId}/details`)
  return data.data
}

type GroupIdInput = ObjectId | { value: ObjectId }

export const useGroupDetails = (groupId: GroupIdInput) => {
  // Get the actual string value if it's a computed ref
  const groupIdValue = (groupId as { value: ObjectId }).value ?? (groupId as ObjectId)

  return useQuery({
    queryKey: ['groups', groupIdValue, 'details'],
    queryFn: () => fetchGroupDetails(groupIdValue),
    enabled: !!groupIdValue,
  })
}
