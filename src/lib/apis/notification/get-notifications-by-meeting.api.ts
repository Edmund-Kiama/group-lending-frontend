import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  Notification,
  NotificationsByMeetingResponse,
  ObjectId,
} from '@/lib/typings/index.typings'

const fetchNotificationsByMeeting = async (meetingId: ObjectId): Promise<Notification[]> => {
  const { data } = await http.get<NotificationsByMeetingResponse>(
    `/notification/meeting/${meetingId}`,
  )
  return data.data
}

export const useNotificationsByMeeting = (meetingId: ObjectId) => {
  return useQuery({
    queryKey: ['notifications', 'meeting', meetingId],
    queryFn: () => fetchNotificationsByMeeting(meetingId),
    enabled: !!meetingId,
  })
}
