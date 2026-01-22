import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  Notification,
  NotificationsByGroupResponse,
  ObjectId,
} from '@/lib/typings/index.typings'

const fetchNotificationsByGroup = async (groupId: ObjectId): Promise<Notification[]> => {
  const { data } = await http.get<NotificationsByGroupResponse>(`/notification/group/${groupId}`)
  return data.data
}

export const useNotificationsByGroup = (groupId: ObjectId) => {
  return useQuery({
    queryKey: ['notifications', 'group', groupId],
    queryFn: () => fetchNotificationsByGroup(groupId),
    enabled: !!groupId,
  })
}
