import { http } from '../http'
import type { GroupMeeting, MeetingListResponse } from '@/lib/typings/index.typings'
import { useQuery } from '@tanstack/vue-query'

const fetchMeetings = async (): Promise<GroupMeeting[]> => {
  const { data } = await http.get<MeetingListResponse>('/group-meeting')
  return data.data
}

export const useMeetings = () => {
  return useQuery({
    queryKey: ['meetings'],
    queryFn: fetchMeetings,
  })
}
