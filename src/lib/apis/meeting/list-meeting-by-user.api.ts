import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GroupMeeting, MeetingListResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchMeetingsByUser = async (userId: ObjectId): Promise<GroupMeeting[]> => {
  const { data } = await http.get<MeetingListResponse>(`/group-meeting/user/${userId}/groups`)
  return data.data
}

export const useMeetingsByUser = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['meetings', 'user', userId],
    queryFn: () => fetchMeetingsByUser(userId),
    enabled: !!userId,
  })
}
