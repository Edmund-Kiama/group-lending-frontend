import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Notification, NotificationListResponse } from '@/lib/typings/index.typings'

const fetchNotifications = async (): Promise<Notification[]> => {
  const { data } = await http.get<NotificationListResponse>('/notification')
  return data.data
}

export const useNotifications = () => {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: fetchNotifications,
  })
}
