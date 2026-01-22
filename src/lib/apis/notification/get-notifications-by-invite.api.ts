import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  Notification,
  NotificationsByInviteResponse,
  ObjectId,
} from '@/lib/typings/index.typings'

const fetchNotificationsByInvite = async (inviteId: ObjectId): Promise<Notification[]> => {
  const { data } = await http.get<NotificationsByInviteResponse>(
    `/notification/group-invite/${inviteId}`,
  )
  return data.data
}

export const useNotificationsByInvite = (inviteId: ObjectId) => {
  return useQuery({
    queryKey: ['notifications', 'invite', inviteId],
    queryFn: () => fetchNotificationsByInvite(inviteId),
    enabled: !!inviteId,
  })
}
