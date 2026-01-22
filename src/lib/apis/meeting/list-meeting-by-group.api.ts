import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GroupMeeting, MeetingListResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchMeetingsByGroup = async (groupId: ObjectId): Promise<GroupMeeting[]> => {
  const { data } = await http.get<MeetingListResponse>(`/group-meeting/group/${groupId}`)
  return data.data
}

export const useMeetingsByGroup = (groupId: ObjectId) => {
  return useQuery({
    queryKey: ['meetings', 'group', groupId],
    queryFn: () => fetchMeetingsByGroup(groupId),
    enabled: !!groupId,
  })
}
